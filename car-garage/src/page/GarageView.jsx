import React from 'react'
import { Link } from 'react-router-dom'
import './GarageView.css'

const GarageView = ({ data, loading, showWelcome = true }) => {
  if (loading) {
    return (
      <div className="garage-container">
        {showWelcome && (
          <>
            <h1>🏁 Welcome to the Race Car Garage! 🏁</h1>
            <div className="garage-subtitle">
              Here is where you can create your very own set of racing cars
            </div>
          </>
        )}
        {!showWelcome && <h1>Your Racing Car Gallery</h1>}
        <div className="loading">Loading your cars...</div>
      </div>
    )
  }
  
  return (
    <div className="garage-container">
      {showWelcome && (
        <>
          <h1>🏁 Welcome to the Race Car Garage! 🏁</h1>
          <div className="garage-subtitle">
            Here is where you can create your very own set of racing cars
          </div>
          
          <div className="author-info">
            <p>Aryan Lakhani</p>
            <p>Z Number- Z23724811</p>
          </div>
          
          <div className="garage-image">
            <img src="/home_car_img.png" alt="Ford GT Racing Car" />
          </div>
        </>
      )}
      
      {!showWelcome && (
        <>
          <h1>🏎️ Your Racing Car Gallery 🏎️</h1>
          <div className="author-info">
            <p>Aryan Lakhani</p>
            <p>Z Number- Z23724811</p>
          </div>
        </>
      )}
      
      {data && data.length > 0 ? (
        <div className="cars-grid">
          {data.map(car => (
            <Link to={`/car/${car.id}`} key={car.id} className="car-link">
              <div className="car-card" style={{borderColor: car.color}}>
                <h3>{car.car_name}</h3>
                
                <div className="car-image">
                  <img src="/speed-car.png" alt="Car" />
                </div>
                
                <div className="car-details">
                  <p><span>Type:</span> {car.car_type}</p>
                  <p><span>Speed:</span> {car.speed} mph</p>
                  <p><span>Boost:</span> {car.boost_type}</p>
                  <p><span>Drive:</span> {car.drive_type}</p>
                  <div className="color-display" style={{backgroundColor: car.color}}></div>
                </div>
                <div className="car-actions">
                  <Link to={`/edit/${car.id}`}>
                    <button className="edit-btn">Edit Car</button>
                  </Link>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty-garage">
          <p>No cars in your garage yet!</p>
          <Link to="/create">
            <button className="headerBtn">Add Your First Car</button>
          </Link>
        </div>
      )}
    </div>
  )
}

export default GarageView