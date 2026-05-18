import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [localTime, setLocalTime] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date());

  // Live Clock
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const convertTime = () => {
    if (!localTime) {
      return {
        gmt: "--:--",
        pst: "--:--",
        ist: "--:--",
        tokyo: "--:--",
        dubai: "--:--",
      };
    }

    const date = new Date(`2026-05-11T${localTime}`);

    return {
      gmt: date.toLocaleTimeString("en-US", {
        timeZone: "GMT",
        hour: "2-digit",
        minute: "2-digit",
      }),

      pst: date.toLocaleTimeString("en-US", {
        timeZone: "America/Los_Angeles",
        hour: "2-digit",
        minute: "2-digit",
      }),

      ist: date.toLocaleTimeString("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
      }),

      tokyo: date.toLocaleTimeString("en-US", {
        timeZone: "Asia/Tokyo",
        hour: "2-digit",
        minute: "2-digit",
      }),

      dubai: date.toLocaleTimeString("en-US", {
        timeZone: "Asia/Dubai",
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
  };

  const { gmt, pst, ist, tokyo, dubai } = convertTime();

  return (
    <div className="container">
      <div className="card">

        <h1>🌍 TimeZone Converter</h1>

        {/* Live Clock */}
        <div className="live-clock">
          ⏰ {currentTime.toLocaleTimeString()}
        </div>

        <p>Enter your local time</p>

        <input
          type="time"
          value={localTime}
          onChange={(e) => setLocalTime(e.target.value)}
        />

        <div className="time-box">

          <div className="box">
            <h2>GMT</h2>
            <h3>{gmt}</h3>
          </div>

          <div className="box">
            <h2>PST</h2>
            <h3>{pst}</h3>
          </div>

          <div className="box">
            <h2>IST</h2>
            <h3>{ist}</h3>
          </div>

          <div className="box">
            <h2>Tokyo</h2>
            <h3>{tokyo}</h3>
          </div>

          <div className="box">
            <h2>Dubai</h2>
            <h3>{dubai}</h3>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;