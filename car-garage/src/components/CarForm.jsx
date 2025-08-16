import React from 'react'
import './CarForm.css'

const CarForm = ({ 
  formData, 
  handleChange, 
  handleSubmit, 
  submitButtonText, 
  cancelAction,
  showDeleteButton = false,  // New prop with default value
  handleDelete              // New prop for delete handler
}) => {
  return (
    <form className="car-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="car_name">Car Name</label>
        <input
          type="text"
          id="car_name"
          name="car_name"
          value={formData.car_name}
          onChange={handleChange}
          required
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="car_type">Car Type</label>
        <select
          id="car_type"
          name="car_type"
          value={formData.car_type}
          onChange={handleChange}
          required
        >
          <option value="">Select a type</option>
          <option value="Sports Car">Sports Car</option>
          <option value="Supercar">Supercar</option>
          <option value="Hypercar">Hypercar</option>
          <option value="Rally Car">Rally Car</option>
          <option value="Formula Car">Formula Car</option>
          <option value="GT Car">GT Car</option>
        </select>
      </div>
      
      <div className="form-group">
        <label htmlFor="speed">Speed (mph)</label>
        <input
          type="number"
          id="speed"
          name="speed"
          value={formData.speed}
          onChange={handleChange}
          min="0"
          required
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="boost_type">Boost Type</label>
        <select
          id="boost_type"
          name="boost_type"
          value={formData.boost_type}
          onChange={handleChange}
          required
        >
          <option value="">Select boost type</option>
          <option value="Turbocharger">Turbocharger</option>
          <option value="Supercharger">Supercharger</option>
          <option value="Electric Boost">Electric Boost</option>
          <option value="Nitrous">Nitrous</option>
          <option value="None">None</option>
        </select>
      </div>
      
      <div className="form-group">
        <label htmlFor="drive_type">Drive Type</label>
        <select
          id="drive_type"
          name="drive_type"
          value={formData.drive_type}
          onChange={handleChange}
          required
        >
          <option value="">Select drive type</option>
          <option value="RWD (Rear Wheel Drive)">RWD (Rear Wheel Drive)</option>
          <option value="FWD (Front Wheel Drive)">FWD (Front Wheel Drive)</option>
          <option value="AWD (All Wheel Drive)">AWD (All Wheel Drive)</option>
          <option value="4WD (Four Wheel Drive)">4WD (Four Wheel Drive)</option>
        </select>
      </div>
      
      <div className="form-group">
        <label htmlFor="color">Car Color</label>
        <input
          type="color"
          id="color"
          name="color"
          value={formData.color}
          onChange={handleChange}
        />
      </div>
      
      <div className="form-actions">
        <button type="submit" className="submit-btn">
          {submitButtonText}
        </button>
        
        {showDeleteButton && (
          <button 
            type="button" 
            className="delete-btn" 
            onClick={handleDelete}
          >
            Delete Car
          </button>
        )}
        
        <button 
          type="button" 
          className="cancel-btn" 
          onClick={cancelAction}
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

export default CarForm
