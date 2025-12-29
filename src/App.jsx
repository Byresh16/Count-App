import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [count, setCount] = useState(0);
  const [animate, setAnimate] = useState(false);

  const handleChange = (value) => {
    setAnimate(true);
    setCount(value);
    setTimeout(() => setAnimate(false), 300);
  };

  return (
    <div>
      <h1 style={{textAlign : 'center'}}>Count App:</h1>
      <h1 className={`count ${animate ? 'animate' : ''}`}>
        Count : {count}
      </h1>

      <div className="buttons">
        <button className='button1' onClick={() => handleChange(count + 1)}>+</button>
        <button className='button2' onClick={() => handleChange(count - 1)}>-</button>
        <button className='button0' onClick={() => handleChange(0)}>Reset</button>
      </div>
    </div>
  );
};

export default App;
