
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
