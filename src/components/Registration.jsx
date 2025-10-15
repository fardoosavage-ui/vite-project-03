import React, { useState } from "react";

export default function RegistrationForm() {
  const [formData, setFormData] = useState({
    name:"", 
    age:"", 
    gender:"",
    email:"",
    phone:"",
    address:"",
    city:"",
    state:"",
    zip:"",
    country:"",
    message:"",
    agree: false,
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
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-2xl">
        <h2 className="text-2xl font-bold mb-6 text-center text-indigo-600">
          Registration Form
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-semibold">Name</label>
            <input
              type="text"
              name="name"
              className="w-full border rounded-lg p-2"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block font-semibold">Age</label>
            <input
              type="number"
              name="age"
              className="w-full border rounded-lg p-2"
              value={formData.age}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block font-semibold">Gender</label>
            <div className="flex items-center gap-4">
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  onChange={handleChange}
                />{" "}
                Male
              </label>
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  onChange={handleChange}
                />{" "}
                Female
              </label>
            </div>
          </div>

          <div>
            <label className="block font-semibold">Email</label>
            <input
              type="email"
              name="email"
              className="w-full border rounded-lg p-2"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block font-semibold">Phone</label>
            <input
              type="text"
              name="phone"
              className="w-full border rounded-lg p-2"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block font-semibold">Address</label>
            <textarea
              name="address"
              className="w-full border rounded-lg p-2"
              value={formData.address}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold">City</label>
              <input
                type="text"
                name="city"
                className="w-full border rounded-lg p-2"
                value={formData.city}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block font-semibold">State</label>
              <input
                type="text"
                name="state"
                className="w-full border rounded-lg p-2"
                value={formData.state}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block font-semibold">ZIP</label>
              <input
                type="text"
                name="zip"
                className="w-full border rounded-lg p-2"
                value={formData.zip}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block font-semibold">Country</label>
              <select
                name="country"
                className="w-full border rounded-lg p-2"
                value={formData.country}
                onChange={handleChange}
              >
                <option value="">Select Country</option>
                <option value="Bangladesh">Bangladesh</option>
                <option value="India">India</option>
                <option value="USA">USA</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-semibold">Message</label>
            <textarea
              name="message"
              className="w-full border rounded-lg p-2"
              value={formData.message}
              onChange={handleChange}
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
            />
            <label>I agree to the terms</label>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Submit
          </button>
        </form>
      </div>

      <div className="bg-white mt-8 shadow-md rounded-xl p-6 w-full max-w-2xl">
        <h3 className="text-lg font-semibold text-indigo-600 mb-2">
          Live Preview
        </h3>
        <pre className="bg-gray-100 p-4 rounded-lg text-sm overflow-auto">
          {JSON.stringify(formData, null, 2)}
        </pre>
      </div>
    </div>
  );
}