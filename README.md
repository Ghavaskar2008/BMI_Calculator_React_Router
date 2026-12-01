# # Ex06 BMI Calculator
## Date:2.12.2026

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM
App.jsx
```

import React, { useState } from "react";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const calculateBMI = (e) => {
    e.preventDefault();

    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (!height || !weight || h <= 0 || w <= 0 ||
        !Number.isFinite(h) || !Number.isFinite(w)) {
      setError("Please enter valid height and weight!");
      setResult(null);
      return;
    }

    const heightInMeters = h / 100;
    const bmi = w / (heightInMeters * heightInMeters);

    let category = "";

    if (bmi < 18.5) {
      category = "Underweight";
    } else if (bmi < 25) {
      category = "Normal Weight";
    } else if (bmi < 30) {
      category = "Overweight";
    } else {
      category = "Obese";
    }

    setResult({
      bmi: bmi.toFixed(2),
      category: category
    });

    setError("");
  };

  const resetCalculator = () => {
    setHeight("");
    setWeight("");
    setResult(null);
    setError("");
  };

  return (
    <div style={styles.container}>
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #eef2ff;
        }

        .calculator {
          width: 90%;
          max-width: 450px;
          background: white;
          padding: 35px;
          border-radius: 18px;
          box-shadow: 0 8px 25px rgba(0,0,0,0.12);
          text-align: center;
        }

        .calculator h1 {
          color: #4338ca;
          margin-bottom: 10px;
        }

        .calculator p {
          color: #64748b;
        }

        .calculator input {
          width: 100%;
          padding: 13px;
          margin: 10px 0;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          font-size: 16px;
        }

        .calculator button {
          width: 100%;
          padding: 13px;
          background: #4f46e5;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          cursor: pointer;
          margin-top: 15px;
        }

        .calculator button:hover {
          background: #3730a3;
        }

        .result {
          margin-top: 25px;
          padding: 20px;
          background: #eef2ff;
          border-radius: 12px;
        }

        .result h2 {
          color: #4338ca;
        }

        .error {
          color: red;
          margin-top: 12px;
        }

        @media(max-width: 480px) {
          .calculator {
            padding: 22px;
          }
        }
      `}</style>

      <div className="calculator">
        <h1>BMI Calculator</h1>
        <p>Calculate Your Body Mass Index</p>

        {!result ? (
          <form onSubmit={calculateBMI}>
            <input
              type="number"
              placeholder="Enter Height (cm)"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              step="any"
              min="0"
            />

            <input
              type="number"
              placeholder="Enter Weight (kg)"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              step="any"
              min="0"
            />

            {error && <div className="error">{error}</div>}

            <button type="submit">
              Calculate BMI
            </button>
          </form>
        ) : (
          <div className="result">
            <h2>Your BMI Result</h2>

            <h1>{result.bmi}</h1>

            <h3>{result.category}</h3>

            <p>Height: {height} cm</p>
            <p>Weight: {weight} kg</p>

            <button onClick={resetCalculator}>
              Calculate Again
            </button>
          </div>
        )}

        <p style={{fontSize: "12px", marginTop: "25px"}}>
          BMI Calculator - React JS Experiment 06
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px"
  }
};

export default App;
```


## OUTPUT
![alt text](<Screenshot 2026-12-01 155358.png>)
![alt text](<Screenshot 2026-12-01 155416.png>)


## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.
