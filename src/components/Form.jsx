import React, { useState } from "react";

export default function RegistrationForm() {
  const [formData, setFormData] = useState({
});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`
      name: ${formData.name}
      age: ${formData.age}
      gender: ${formData.gender}
      email: ${formData.email}
      phone: ${formData.phone}
      address: ${formData.address}
      city: ${formData.city}
      state: ${formData.state}
      zip: ${formData.zip}
      country: ${formData.country}
      message: ${formData.message}
    `);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name: </label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} />
        </div>

        <div>
          <label>Age: </label>
          <input type="number" name="age" value={formData.age} onChange={handleChange} />
        </div>

        <div>
          <label>Gender: </label>
          <input type="radio" name="gender" value="Male" onChange={handleChange} /> Male
          <input type="radio" name="gender" value="Female" onChange={handleChange} /> Female
        </div>

        <div>
          <label>Email: </label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} />
        </div>

        <div>
          <label>Phone: </label>
          <input type="text" name="phone" value={formData.phone} onChange={handleChange} />
        </div>

        <div>
          <label>Address: </label>
          <textarea name="address" value={formData.address} onChange={handleChange} />
        </div>

        <div>
          <label>City: </label>
          <input type="text" name="city" value={formData.city} onChange={handleChange} />
        </div>

        <div>
          <label>State: </label>
          <input type="text" name="state" value={formData.state} onChange={handleChange} />
        </div>

        <div>
          <label>ZIP: </label>
          <input type="text" name="zip" value={formData.zip} onChange={handleChange} />
        </div>

        <div>
          <label>Country: </label>
          <select name="country" value={formData.country} onChange={handleChange}>
            <option value="">Select Country</option>
            <option value="Bangladesh">Bangladesh</option>
            <option value="India">India</option>
            <option value="USA">USA</option>
          </select>
        </div>

        <div>
          <label>Message: </label>
          <textarea name="message" value={formData.message} onChange={handleChange} />
        </div>

        <div>
          <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
          />
          <label>I agree to the terms</label>
        </div>

        <button type="submit">Submit</button>
      </form>

      <hr />

      <h3>Live Preview</h3>
      <pre>{JSON.stringify(formData, null, 2)}</pre>
    </div>
  );
}