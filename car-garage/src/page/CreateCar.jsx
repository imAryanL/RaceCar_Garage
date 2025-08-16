import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../client.js'
import CarForm from '../components/CarForm'
import './CreateCar.css'

const CreateCar = ({ refreshCars }) => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    car_name: '',
    car_type: '',
    speed: '',
    boost_type: '',
    drive_type: '',
    color: '#ff0000'
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prevState => ({
      ...prevState,
      [name]: name === 'speed' ? parseInt(value) || '' : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      // Format the data to match the table structure
      const carData = {
        car_name: formData.car_name,
        car_type: formData.car_type,
        speed: parseInt(formData.speed) || 0,
        boost_type: formData.boost_type,
        drive_type: formData.drive_type,
        color: formData.color
      }
      
      console.log('Sending to Supabase:', carData)
      
      // Insert data into Supabase
      const { data, error } = await supabase
        .from('Car Garage')
        .insert([carData])
      
      if (error) {
        console.error('Supabase error:', error)
        throw error
      }
      
      console.log('Car added successfully!')
      
      // Refresh the cars data before navigating
      await refreshCars()
      
      // Navigate back to home page
      navigate('/')
    } catch (error) {
      console.error('Error adding car:', error.message)
      alert(`Failed to add car: ${error.message}`)
    }
  }

  return (
    <div className="create-car-container">
      <h2>Add a New Racing Car</h2>
      <CarForm 
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        submitButtonText="Add to Garage"
        cancelAction={() => navigate('/')}
      />
    </div>
  )
}

export default CreateCar