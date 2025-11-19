import React, { useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [firstName, setFirstname] = useState("");
  const [lastName, setLastname] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [emailId, setemailId] = useState("");


  const handleLogin = (e) => {
    e.preventDefault();

    const validUsername = "admin";
    const validPassword = "admin";

    if (username === validUsername && password === validPassword) {
      setIsLoggedIn(true);
    } else {
      alert("Invalid username or password");
    }
  };

  const goToProfile = () => {
    setShowProfile(true);
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    alert(
      'Profile Updated!'
    );
  };

  const showMyLocation = () => {
    if(!navigator.geolocation){
      alert("Geolocation not suppoerted");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        alert(`Your Location: \n\nLatitude: ${latitude}\nLongitude: ${longitude}`);
      },
      () => {
      alert("Unable to fetch your location");
      }
    );
  };

  // const showMessage = () => {
  //   alert("Login successful!");
  // };

  return (
    <div style={{ width: "300px", margin: "50px auto", textAlign: "center" }}>
      {!isLoggedIn ? (
        <form onSubmit={handleLogin}>
          <h2>Login</h2>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
          />
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "10px",
              background: "blue",
              color: "white",
              border: "none",
            }}
          >
            Login
          </button>
        </form>
      ) : !showProfile ? (
        <div>
          <h2>Welcome, {username}!</h2>
          <button
            onClick={goToProfile}
            style={{
              padding: "10px 20px",
              background: "Maroon",
              color: "white",
              border: "none",
              margin: "10px"
            }}
          >
          Profile Setup
          </button>
          <button
            onClick={showMyLocation}
            style={{
              padding: "10px 20px",
              background: "Blue",
              color: "white",
              border: "none",
              margin: "10px",
              alignItems: "center",
            }}
          >
          Show Location
          </button>
        </div>
      ) : (
        <div>
          <h2>Update Profile</h2>

          <form onSubmit={handleProfileSubmit}>
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstname(e.target.value)}
              style={{
                width: "100%",
                marginBottom: "10px",
                padding: "8px"
              }}
            />
            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastname(e.target.value)}
              style={{
                width: "100%",
                marginBottom: "10px",
                padding: "8px"
              }}
            />
            <input
              type="number"
              placeholder="Phone Number"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              style={{
                width: "100%",
                marginBottom: "10px",
                padding: "8px"
              }}
            />
            <input
              type="email"
              placeholder="email"
              value={emailId}
              onChange={(e) => setemailId(e.target.value)}
              style={{
                width: "100%",
                marginBottom: "10px",
                padding: "8px"
              }}
            />
            <button
              type="Submit"
              style={{
                width: "100%",
                padding: "10px",
                background: "blue",
                color: "white",
                border: "none",
              }}
            >
              Save Profile
            </button>
          </form>
        </div>
        )}
    </div>
  );
}

      export default App;