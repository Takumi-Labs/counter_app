import { setState } from "react";

function App() {
  const [num, setNum] = setState(0);

  return (
    <div className="app-container">
      <h1 className="counter-heading">Current Number:{num} </h1>
      <div className="button-container">
        <button onClick={() => setNum + 1} className="counter-button">
          Click to Add
        </button>
        <button onClick={() => setNum + 1} className="counter-button">
          Click To Subtract
        </button>
      </div>
    </div>
  );
}

export default App;
