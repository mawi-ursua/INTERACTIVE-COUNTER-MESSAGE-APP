import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);
  const reset = () => setCount(0);

  const handleInputChange = (e) => setMessage(e.target.value);

  return (
    <div className="app">
      <h1>REACT COUNTER AND MESSAGE APP</h1>

      <div className="box">
      <h2>Number Count: {count}</h2> 

      <div className="buttons">
        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
        <button onClick={reset}>Reset</button>
      </div>

      {count >= 5 && <h3 className="goal">Goal Reached!</h3>}

      </div>

      <hr />

      <div className="msgbox">
      <div>
        <h2>Message App</h2>
        <input
          type="text"
          placeholder="Type a message..."
          value={message}
          onChange={handleInputChange}
        />
        <p>Your Message: {message}</p>
      </div>
      </div>
    </div>
  );
}

export default App;

