import React, { useRef, useState } from "react";


export default function BMICalculator() {
  const heightRef = useRef();
  const weightRef = useRef();
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    const height = parseFloat(heightRef.current.value);
    const weight = parseFloat(weightRef.current.value);

    if (!height || !weight || height <= 0 || weight <= 0) {
      setBmi(null);
      setCategory("Please enter valid numbers!");
      return;
    }

    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
    setBmi(bmiValue);

    if (bmiValue < 18.5) setCategory("Underweight");
    else if (bmiValue < 24.9) setCategory("Normal Weight");
    else if (bmiValue < 29.9) setCategory("Overweight");
    else setCategory("Obese");
  };

  const resetForm = () => {
    heightRef.current.value = "";
    weightRef.current.value = "";
    setBmi(null);
    setCategory("");
  };

  return (
    <div className="bmi-container">
      <h2>BMI Calculator</h2>

      <div className="form">
        <label>Height (cm):</label>
        <input type="number" ref={heightRef} placeholder="Enter height in cm" />

        <label>Weight (kg):</label>
        <input type="number" ref={weightRef} placeholder="Enter weight in kg" />

        <div className="buttons">
          <button onClick={calculateBMI}>Calculate BMI</button>
          <button className="reset" onClick={resetForm}>Reset</button>
        </div>
      </div>

      {bmi && (
        <div className="result">
          <h3>Your BMI: {bmi}</h3>
          <p className="category">{category}</p>
        </div>
      )}

      {!bmi && category && (
        <p className="error">{category}</p>
      )}
    </div>
  );
}