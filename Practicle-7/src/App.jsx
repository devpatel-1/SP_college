import { useState } from "react";
import "./App.css";

function App() {
  // Form data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    rating: "",
    comments: ""
  });

  // Error messages
  const [errors, setErrors] = useState({});

  // Confirmation message
  const [submitted, setSubmitted] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    // Clear error for the field
    setErrors({
      ...errors,
      [name]: ""
    });

    setSubmitted(false);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    // Validate name
    if (formData.name.trim() === "") {
      newErrors.name = "Name is required";
    }

    // Validate email
    if (formData.email.trim() === "") {
      newErrors.email = "Email is required";
    } else if (!formData.email.includes("@")) {
      newErrors.email = "Enter a valid email";
    }

    // Validate rating
    if (formData.rating === "") {
      newErrors.rating = "Please select a rating";
    }

    // Validate comments
    if (formData.comments.trim() === "") {
      newErrors.comments = "Comments are required";
    }

    setErrors(newErrors);

    // If no errors
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div className="page">

      {/* Header */}
      <header className="header">
        <h1>Feedback Form</h1>
        <p>We value your feedback</p>
      </header>

      {/* Main Content */}
      <main className="main">

        <div className="form-container">

          <h2>Give Your Feedback</h2>

          <form onSubmit={handleSubmit}>

            {/* Name */}
            <label>Name</label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />

            {errors.name && (
              <p className="error">{errors.name}</p>
            )}


            {/* Email */}
            <label>Email</label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />

            {errors.email && (
              <p className="error">{errors.email}</p>
            )}


            {/* Rating */}
            <label>Rating</label>

            <select
              name="rating"
              value={formData.rating}
              onChange={handleChange}
            >
              <option value="">Select Rating</option>
              <option value="1">1 - Poor</option>
              <option value="2">2 - Fair</option>
              <option value="3">3 - Good</option>
              <option value="4">4 - Very Good</option>
              <option value="5">5 - Excellent</option>
            </select>

            {errors.rating && (
              <p className="error">{errors.rating}</p>
            )}


            {/* Comments */}
            <label>Comments</label>

            <textarea
              name="comments"
              value={formData.comments}
              onChange={handleChange}
              placeholder="Enter your comments"
              rows="5"
            ></textarea>

            {errors.comments && (
              <p className="error">{errors.comments}</p>
            )}


            {/* Submit Button */}
            <button type="submit">
              Submit Feedback
            </button>

          </form>


          {/* Confirmation */}
          {submitted && (
            <div className="success">
              Thank you! Your feedback has been submitted successfully.
            </div>
          )}

        </div>

      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Feedback Form | All Rights Reserved</p>
      </footer>

    </div>
  );
}

export default App;