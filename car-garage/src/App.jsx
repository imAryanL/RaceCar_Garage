import './App.css'
import React, { useState, useEffect } from 'react'
import { useRoutes, Link, useLocation } from 'react-router-dom'
import { supabase } from '../client.js'
import CreateCar from './page/CreateCar'
import EditCar from './page/EditCar'
import GarageView from './page/GarageView'
import CarDetails from './page/CarDetails'

const App = () => {
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)
  const location = useLocation()

  // Function to fetch cars from Supabase
  const fetchCars = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('Car Garage')
        .select('*')
        .order('car_name', { ascending: true })
      
      if (error) throw error
      
      setCars(data || [])
    } catch (error) {
      console.error('Error fetching cars:', error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Initial fetch of cars
    fetchCars()
  }, [])

  // Sets up routes
  let element = useRoutes([
    {
      path: "/",
      element: <GarageView data={cars} loading={loading} showWelcome={true} />
    },
    {
      path: "/garage",
      element: <GarageView data={cars} loading={loading} showWelcome={false} />
    },
    {
      path: "/edit/:id",
      element: <EditCar data={cars} refreshCars={fetchCars} />
    },
    {
      path: "/create",
      element: <CreateCar refreshCars={fetchCars} />
    },
    // In the routes array, add:
    {
      path: "/car/:id",
      element: <CarDetails data={cars} />
    }
  ]);

  return (
    <div className="app-container">
      <div className="sidebar">
        <h2>Racing Garage</h2>
        <nav>
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
            Home
          </Link>
          <Link to="/create" className={location.pathname === '/create' ? 'active' : ''}>
            Create a Car
          </Link>
          <Link to="/garage" className={location.pathname === '/garage' ? 'active' : ''}>
            Car Garage
          </Link>
        </nav>
      </div>
      <div className="content-area">
        {element}
      </div>
    </div>
  );
}

export default App
