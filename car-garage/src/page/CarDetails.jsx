import React from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import './CarDetails.css'

const CarDetails = ({ data }) => {
  const { id } = useParams()
  const navigate = useNavigate()
  const car = data.find(car => car.id === parseInt(id))

  if (!car) {
    return (
      <div className="details-container">
        <div className="car-not-found">
          <h2>Car not found</h2>
          <Link to="/">
            <button className="back-btn">Back to Garage</button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="details-container">
      <h2>{car.car_name}</h2>
      
      <div className="car-details-card" style={{borderColor: car.color}}>
        <div className="car-image-large">
          <img src="/speed-car.png" alt="Car" />
        </div>
        
        <div className="details-grid">
          <div className="detail-item">
            <h3>Basic Information</h3>
            <p><span>Type:</span> {car.car_type}</p>
            <p><span>Speed:</span> {car.speed} mph</p>
          </div>
          
          <div className="detail-item">
            <h3>Performance</h3>
            <p><span>Boost System:</span> {car.boost_type}</p>
            <p><span>Drive:</span> {car.drive_type}</p>
            <p><span>Configuration:</span> {car.drive_type.includes('Wheel') ? 'Wheel Drive' : 'Drive'}</p>
          </div>
          
          <div className="detail-item">
            <h3>Appearance</h3>
            <p><span>Custom Color:</span></p>
            <div className="color-display-large" style={{backgroundColor: car.color}}></div>
          </div>
        </div>

        <div className="detail-actions">
          <Link to={`/edit/${car.id}`}>
            <button className="edit-btn">Edit Car</button>
          </Link>
          <button className="back-btn" onClick={() => navigate('/')}>
            Back to Garage
          </button>
        </div>
      </div>
    </div>
  )
}

export default CarDetails