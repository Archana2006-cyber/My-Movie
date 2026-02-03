import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Home from "./components/Home";
import Help from "./components/Help";
import About from "./components/About";

export default function App() {
  const [page, setPage] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [movie, setMovie] = useState(null);
  const [date, setDate] = useState("");
  const [show, setShow] = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [booked, setBooked] = useState(false);
  const [bookingId, setBookingId] = useState("");

  const handleLogin = () => {
    if (username === "user" && password === "1234") {
      setPage("home");
      setLoginError("");
    } else {
      setLoginError("Invalid username or password");
    }
  };

  const handleLogout = () => {
    setPage("login");
    setUsername("");
    setPassword("");
    setMovie(null);
    setDate("");
    setShow("");
    setSelectedSeats([]);
    setBooked(false);
  };

  if (page === "login") {
    return (
      <Login
        username={username}
        password={password}
        setUsername={setUsername}
        setPassword={setPassword}
        handleLogin={handleLogin}
        loginError={loginError}
      />
    );
  }

  return (
    <div className="container">
      <Navbar setPage={setPage} handleLogout={handleLogout} />
      {page === "home" && (
        <Home
          movie={movie}
          setMovie={setMovie}
          date={date}
          setDate={setDate}
          show={show}
          setShow={setShow}
          selectedSeats={selectedSeats}
          setSelectedSeats={setSelectedSeats}
          booked={booked}
          setBooked={setBooked}
          bookingId={bookingId}
          setBookingId={setBookingId}
        />
      )}
      {page === "help" && <Help />}
      {page === "about" && <About />}
    </div>
  );
}
