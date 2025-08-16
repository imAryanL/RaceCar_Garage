import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../../client.js'
import CarForm from '../components/CarForm'
import './EditCar.css'

const EditCar = ({ data, refreshCars }) => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    car_name: '',
    car_type: '',
    speed: '',
    boost_type: '',
    drive_type: '',
    color: ''
  })
  const [loading, setLoading] = useState(true)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false) // Add this state

  useEffect(() => {
    // For now, use the mock data passed from App.jsx
    const car = data.find(car => car.id === parseInt(id))
    
    if (car) {
      setFormData(car)
      setLoading(false)
    } else {
      console.error('Car not found')
      navigate('/')
    }
  }, [id, data, navigate])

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
      const { error } = await supabase
        .from('Car Garage')
        .update(formData)
        .eq('id', id)
      
      if (error) throw error
      
      console.log('Car updated successfully')
      
      // Refresh the cars data before navigating
      await refreshCars()
      
      navigate('/')
    } catch (error) {
      console.error('Error updating car:', error.message)
      alert(`Failed to update car: ${error.message}`)
    }
  }

  const handleDelete = async () => {
    // Instead of window.confirm, we'll set the state to show our custom dialog
    setShowDeleteConfirm(true)
  }

  const confirmDelete = async () => {
    try {
      const { error } = await supabase
        .from('Car Garage')
        .delete()
        .eq('id', id)
      
      if (error) throw error
      
      console.log('Car deleted successfully')
      
      // Refresh the cars data before navigating
      await refreshCars()
      
      navigate('/')
    } catch (error) {
      console.error('Error deleting car:', error.message)
      alert(`Failed to delete car: ${error.message}`)
    }
  }

  const cancelDelete = () => {
    setShowDeleteConfirm(false)
  }

  if (loading) {
    return <div className="loading">Loading car details...</div>
  }

  return (
    <div className="edit-car-container">
      <h2>Edit Race Car</h2>
      
      {showDeleteConfirm ? (
        <div className="delete-confirm-overlay">
          <div className="delete-confirm-dialog">
            <h3>Delete Confirmation</h3>
            <p>Are you sure you want to delete this car?</p>
            <div className="delete-confirm-actions">
              <button className="confirm-yes-btn" onClick={confirmDelete}>Yes</button>
              <button className="confirm-no-btn" onClick={cancelDelete}>No</button>
            </div>
          </div>
        </div>
      ) : null}
      
      <CarForm 
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        submitButtonText="Update Car"
        cancelAction={() => navigate('/')}
        showDeleteButton={true}
        handleDelete={handleDelete}
      />
    </div>
  )
}

export default EditCar