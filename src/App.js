import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState, useEffect } from 'react';

function App() {
   const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    salary: "",
    pin: "",
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let newErrors = {};

    // First Name
    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    // Last Name
    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    // Email
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Invalid email address";
    }

    // Phone
    if (!formData.phone) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone must be 10 digits";
    }

    // Salary
    if (!formData.salary) {
      newErrors.salary = "Salary is required";
    } else if (formData.salary < 10000) {
      newErrors.salary = "Minimum salary should be 10000";
    }

    // PIN
    if (!formData.pin) {
      newErrors.pin = "PIN is required";
    } else if (!/^[0-9]{4}$/.test(formData.pin)) {
      newErrors.pin = "PIN must be 4 digits";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };
  // user Service 

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const submitApplication = async () => {
    try {
      const response = await fetch("http://localhost:8081", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      console.log("Application Saved:", data);

    } catch (error) {
      console.error("Error:", error);
    }
  };

  useEffect(() => {
    // user service api
    const userService = async () => {
      try {
        const response = await fetch('http://localhost:8081');
        const result = await response.json();
        setData(result); // 2. Store data in state
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
     // card Service api
        const cardService = async () => {
      try {
        const response = await fetch('http://localhost:8082');
        const result = await response.json();
        setData(result); // 2. Store data in state
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

      // Generate Card
  const generateCard = async () => {
    try {
      const response = await fetch(
        "http://localhost:8080/api/generate-card",
        {
          method: "POST",
        }
      );

      const data = await response.json();

      console.log("Card Generated:", data);

    } catch (error) {
      console.error(error);
    }
  };

     // Set PIN
   const setPin = async () => {
    try {
      const response = await fetch(
        "http://localhost:8080/api/set-pin",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            pin: "1234",
          }),
        }
      );

      const data = await response.json();

      console.log("PIN Set:", data);

    } catch (error) {
      console.error(error);
    }
  };

    userService(); // 3. Call the function
  }, []); // Empty array ensures it only runs on mount


  if (loading) return <p>Loading...</p>;
  // return <div>{JSON.stringify(data)}</div>;
// }
  return (
    <div className="container-fluid py-4 bg-light">
        <div className="container">
          {/* Header */}
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold text-primary">🏦 Z Bank Credit Card</h1>
            <p className="text-muted fs-5 mt-3">
              Complete Credit Card Application Flow UI
            </p>
          </div>
  
          {/* Landing Page */}
          <section className="card shadow-lg border-0 rounded-4 p-4 mb-5">
            <div className="row align-items-center g-4">
              <div>
                <h2 className="text-4xl font-bold text-gray-800 leading-tight">
                  Apply for Your Perfect Credit Card
                </h2>
                <p className="mt-5 text-gray-600 text-lg">
                  Get approved in minutes with our streamlined digital application process.
                </p>
  
                <button className="btn btn-primary btn-lg mt-4 px-4 py-3">
                  Apply Now →
                </button>
              </div>
  
              <div className="d-grid gap-3">
                <div className="bg-gradient-to-r from-slate-900 to-slate-700 text-white rounded-3xl p-6 shadow-xl">
                  <div className="text-3xl">💎</div>
                  <h3 className="text-2xl font-bold mt-3">PLATINUM</h3>
                  <p className="mt-2 text-lg">$40,000 Limit</p>
                </div>
  
                <div className="bg-gradient-to-r from-yellow-500 to-yellow-300 text-black rounded-3xl p-6 shadow-xl">
                  <div className="text-3xl">⭐</div>
                  <h3 className="text-2xl font-bold mt-3">GOLD</h3>
                  <p className="mt-2 text-lg">$20,000 Limit</p>
                </div>
  
                <div className="bg-gradient-to-r from-blue-700 to-blue-500 text-white rounded-3xl p-6 shadow-xl">
                  <div className="text-3xl">💳</div>
                  <h3 className="text-2xl font-bold mt-3">VISA</h3>
                  <p className="mt-2 text-lg">$10,000 Limit</p>
                </div>
              </div>
            </div>
          </section>
  
          {/* Application Form */}
          <section className="card shadow-lg border-0 rounded-4 p-4 mb-5">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-3xl font-bold text-gray-800">Application Form</h2>
  
              <div className="flex gap-4">
                <div className="bg-blue-700 text-white px-5 py-2 rounded-full font-semibold">
                  1 Basic Info
                </div>
                <div className="bg-gray-200 px-5 py-2 rounded-full font-semibold">
                  2 Employment
                </div>
                <div className="bg-gray-200 px-5 py-2 rounded-full font-semibold">
                  3 Identity
                </div>
              </div>
            </div>
  
            <div className="row g-4">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                className="form-control form-control-lg"
                // value={formData.firstName}
                onChange={handleChange}
              />
                {errors.firstName && (
            <small className="text-danger">
              {errors.firstName}
            </small>
          )}

              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                className="form-control form-control-lg"
                value={formData.lastName}
                onChange={handleChange}
              />
               {errors.lastName && (
            <small className="text-danger">
              {errors.lastName}
            </small>
          )}

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                className="form-control form-control-lg"
                value={formData.email}
                onChange={handleChange}
              />

          {errors.email && (
            <small className="text-danger">
              {errors.email}
            </small>
          )}
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                className="form-control form-control-lg"
                value={formData.phone}
                onChange={handleChange}
              />
                     {errors.phone && (
            <small className="text-danger">
              {errors.phone}
            </small>
          )}
            </div>
  
            <div className="mt-10 flex justify-end">
              <button className="btn btn-primary btn-lg" onClick={validate}>
                Next Step →
              </button>
            </div>
          </section>
  
          {/* Employment Information */}
          <section className="card shadow-lg border-0 rounded-4 p-4 mb-5">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              Employment Information
            </h2>
  
            <div className="row g-4">
              <select className="form-control form-control-lg">
                <option>Employed</option>
                <option>Self-Employed</option>
                <option>Student</option>
              </select>
  
              <input
                type="number"
                name="salary"
                placeholder="Annual Income"
                className="form-control form-control-lg"
                value={formData.salary}
                onChange={handleChange}
              />
                     {errors.salary && (
            <small className="text-danger">
              {errors.salary}
            </small>
          )}
  
              <input
                type="number"
                placeholder="Existing Credit Cards"
                className="form-control form-control-lg"
              />
            </div>
  
            <div className="mt-10 flex justify-between">
              <button className="btn btn-secondary btn-lg">
                ← Back
              </button>
  
              <button className="btn btn-primary btn-lg">
                Next Step →
              </button>
            </div>
          </section>
  
          {/* Identity Verification */}
          <section className="card shadow-lg border-0 rounded-4 p-4 mb-5">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              Identity Verification
            </h2>
  
            <div className="grid gap-6">
              <select className="form-control form-control-lg">
                <option>Salary Slip</option>
                <option>Aadhar Card</option>
                <option>Driving License</option>
              </select>
  
              <input
                type="text"
                placeholder="Document Number"
                className="form-control form-control-lg"
              />
  
              <div className="border-2 border-dashed border-blue-400 rounded-3xl p-10 text-center bg-blue-50">
                <div className="text-5xl">📄</div>
                <p className="mt-4 text-lg text-gray-700">
                  Click to upload or drag and drop
                </p>
                <p className="text-gray-500 mt-2">PDF, JPG or PNG (Max 5MB)</p>
              </div>
            </div>
  
            <div className="mt-10 flex justify-between">
              <button className="btn btn-secondary btn-lg">
                ← Back
              </button>
  
              <button className="btn btn-success btn-lg" onclick={submitApplication}>
                Submit Application
              </button>
            </div>
          </section>
  
          {/* Processing Screen */}
          <section className="bg-white rounded-3xl shadow-2xl p-14 text-center">
            <div className="animate-pulse text-7xl">⏳</div>
            <h2 className="mt-6 text-4xl font-bold text-gray-800">
              Checking your credit score...
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              This usually takes 30–60 seconds
            </p>
          </section>
  
          {/* Approval Screen */}
          <section className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-3xl shadow-2xl p-14 text-center text-white">
            <div className="text-8xl">✅</div>
            <h2 className="mt-6 text-5xl font-bold">Congratulations! 🎉</h2>
            <p className="mt-4 text-2xl">
              Your credit card application has been approved
            </p>
  
            <div className="mt-10 inline-block bg-white text-black rounded-3xl p-8 shadow-2xl text-left w-full max-w-lg">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold">Z BANK PLATINUM</h3>
                <span className="text-green-700 font-bold">APPROVED</span>
              </div>
  
              <div className="mt-10 text-3xl tracking-widest font-mono">
                •••• •••• •••• 1234
              </div>
  
              <div className="mt-8 flex justify-between text-lg">
                <div>
                  <p className="text-gray-500">CARD HOLDER</p>
                  <p className="font-bold">JOHN DOE</p>
                </div>
  
                <div>
                  <p className="text-gray-500">LIMIT</p>
                  <p className="font-bold">$40,000</p>
                </div>
              </div>
            </div>
  
            <button className="mt-10 px-8 py-4 bg-white text-green-700 rounded-2xl text-lg font-bold shadow-xl">
              Set Your PIN →
            </button>
          </section>
  
          {/* PIN Setup */}
          <section className="card shadow-lg border-0 rounded-4 p-4 mb-5">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              First Time PIN Setup
            </h2>
  
            <div className="grid gap-6 max-w-2xl mx-auto">
              <input
                type="text"
                placeholder="Card Number"
                className="form-control form-control-lg"
              />
  
              <input
                type="text"
                placeholder="Document ID"
                className="form-control form-control-lg"
              />
  
              <input
                type="password"
                name="pin"
                placeholder="New PIN"
                className="form-control form-control-lg"
                value={formData.pin}
                onChange={handleChange}
              />
                {errors.pin && (
            <small className="text-danger">
              {errors.pin}
            </small>
          )}
  
              <input
                type="password"
                placeholder="Confirm New PIN"
                className="form-control form-control-lg"
                value={formData.pin}
              />
                {errors.pin && (
            <small className="text-danger">
              {errors.pin}
            </small>
          )}
  
              <div className="alert alert-primary">
                🔒 Your PIN is encrypted and secure. Never share it with anyone.
              </div>
  
              <button className="btn btn-primary btn-lg">
                Set PIN
              </button>
            </div>
          </section>
  
          {/* Dashboard */}
          <section className="card shadow-lg border-0 rounded-4 p-4 mb-5">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6">
              <div>
                <h2 className="text-4xl font-bold text-gray-800">
                  Welcome back, John! 👋
                </h2>
                <p className="mt-2 text-gray-600 text-lg">
                  Manage your cards and payments easily.
                </p>
              </div>
  
              <div className="bg-gradient-to-r from-slate-900 to-blue-900 text-white rounded-3xl p-8 w-full md:w-96 shadow-2xl">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold">Z BANK</h3>
                  <span className="text-green-400 font-semibold">ACTIVATED</span>
                </div>
  
                <div className="mt-10 text-3xl tracking-widest font-mono">
                  •••• •••• •••• 9012
                </div>
  
                <div className="mt-8 flex justify-between">
                  <div>
                    <p className="text-sm text-gray-300">CARD HOLDER</p>
                    <p className="font-bold">JOHN DOE</p>
                  </div>
  
                  <div>
                    <p className="text-sm text-gray-300">TYPE</p>
                    <p className="font-bold">VISA</p>
                  </div>
                </div>
              </div>
            </div>
  
            <div className="grid md:grid-cols-3 gap-6 mt-10">
              <div className="bg-blue-50 rounded-3xl p-8 shadow-md">
                <p className="text-gray-500 text-lg">Available Credit</p>
                <h3 className="text-4xl font-bold text-blue-900 mt-3">$38,500</h3>
              </div>
  
              <div className="bg-red-50 rounded-3xl p-8 shadow-md">
                <p className="text-gray-500 text-lg">Current Balance</p>
                <h3 className="text-4xl font-bold text-red-700 mt-3">$1,500</h3>
              </div>
  
              <div className="bg-green-50 rounded-3xl p-8 shadow-md">
                <p className="text-gray-500 text-lg">Payment Due</p>
                <h3 className="text-4xl font-bold text-green-700 mt-3">May 15</h3>
              </div>
            </div>
  
            <div className="mt-10 flex flex-wrap gap-5">
              <button className="px-8 py-4 bg-blue-700 text-white rounded-2xl text-lg font-semibold">
                My Cards
              </button>
  
              <button className="px-8 py-4 bg-gray-200 rounded-2xl text-lg font-semibold">
                Make Payment
              </button>
  
              <button className="px-8 py-4 bg-gray-200 rounded-2xl text-lg font-semibold">
                Statements
              </button>
  
              <button className="px-8 py-4 bg-gray-200 rounded-2xl text-lg font-semibold">
                Settings
              </button>
            </div>
          </section>
        </div>
      </div>
        );
}

export default App;
