import React, { useState } from 'react';
import { FormData, validateForm } from '../utils/formValidation';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    confirmEmail: '',
    question: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const validation = validateForm(formData);
    
    if (validation.isValid) {
      setShowSuccess(true);
      setErrors([]);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        confirmEmail: '',
        question: ''
      });
    } else {
      setErrors(validation.errors);
      setShowSuccess(false);
    }
  };

  return (
    <main id="main-content">
      {/* Contact form section */}
      <section>
        <h2>Send Us a Message</h2>
        <p>
          Have questions about California? We'd love to hear from you! Please fill out the form below 
          and we'll get back to you as soon as possible.
        </p>
        
        {showSuccess && (
          <div style={{
            backgroundColor: '#d4edda',
            color: '#155724',
            padding: '15px',
            borderRadius: '5px',
            margin: '20px 0',
            border: '1px solid #c3e6cb'
          }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#155724' }}>✅ Thank You!</h3>
            <p style={{ margin: 0 }}>Your message has been received. We'll get back to you soon!</p>
          </div>
        )}

        {errors.length > 0 && (
          <div style={{
            backgroundColor: '#f8d7da',
            color: '#721c24',
            padding: '15px',
            borderRadius: '5px',
            margin: '20px 0',
            border: '1px solid #f5c6cb'
          }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#721c24' }}>Please fix the following errors:</h3>
            <ul style={{ margin: 0, paddingLeft: '20px' }}>
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </div>
        )}
        
        {/* Web form with all required fields */}
        <form onSubmit={handleSubmit}>
          {/* First Name field */}
          <div className="form-group">
            <label htmlFor="firstName">First Name:</label>
            <input 
              type="text" 
              id="firstName" 
              name="firstName" 
              value={formData.firstName}
              onChange={handleInputChange}
              required 
            />
          </div>
          
          {/* Last Name field */}
          <div className="form-group">
            <label htmlFor="lastName">Last Name:</label>
            <input 
              type="text" 
              id="lastName" 
              name="lastName" 
              value={formData.lastName}
              onChange={handleInputChange}
              required 
            />
          </div>
          
          {/* Email field */}
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value={formData.email}
              onChange={handleInputChange}
              required 
            />
          </div>
          
          {/* Confirm Email field */}
          <div className="form-group">
            <label htmlFor="confirmEmail">Confirm Email:</label>
            <input 
              type="email" 
              id="confirmEmail" 
              name="confirmEmail" 
              value={formData.confirmEmail}
              onChange={handleInputChange}
              required 
            />
          </div>
          
          {/* User question textarea */}
          <div className="form-group">
            <label htmlFor="question">Your Question:</label>
            <textarea 
              id="question" 
              name="question" 
              placeholder="Please enter your question or message here..."
              value={formData.question}
              onChange={handleInputChange}
              required
            />
          </div>
          
          {/* Submit button */}
          <div className="form-group">
            <button type="submit">Submit</button>
          </div>
        </form>
      </section>

      {/* Contact information section */}
      <section>
        <h2>Other Ways to Reach Us</h2>
        <div className="highlight">Contact Information</div>
        
        <ul>
          <li><strong>Email:</strong> info@california-website.com</li>
          <li><strong>Phone:</strong> (555) 123-4567</li>
          <li><strong>Address:</strong> 123 California Street, Sacramento, CA 95814</li>
          <li><strong>Hours:</strong> Monday - Friday, 9:00 AM - 5:00 PM PST</li>
        </ul>
      </section>

      {/* FAQ section */}
      <section>
        <h2>Frequently Asked Questions</h2>
        <p>Before contacting us, you might find the answer to your question in our FAQ section:</p>
        
        <ul>
          <li>
            <strong>Q: What is the best time to visit California?</strong><br />
            A: California's climate varies by region, but generally spring and fall offer the most pleasant weather throughout the state.
          </li>
          
          <li>
            <strong>Q: Do I need a car to get around California?</strong><br />
            A: While public transportation is available in major cities, having a car is recommended for exploring the state's diverse regions.
          </li>
          
          <li>
            <strong>Q: What are the must-see attractions in California?</strong><br />
            A: Popular attractions include Yosemite National Park, the Golden Gate Bridge, Disneyland, Hollywood, and the Pacific Coast Highway.
          </li>
        </ul>
      </section>
    </main>
  );
};

export default Contact;
