import { useState } from "react";
import "./App.css";
import Users from "./component/Users/Users";

function App() {
  const [count, setcount] = useState(0);
  const handlecount = () => setcount(count + 1);
  const decrement = () => setcount(count - 1);

  return (
    <>
      <div className="home-container">
        <h1 className="heading">welcome to our website</h1>
      </div>
      <div className="increment-class">
        <h2>React Counter App</h2>
        <div className="count">count: {count}</div>
        <div className="btn">
          <button onClick={handlecount}>Increment</button>
          <button onClick={decrement}>Decrement</button>
        </div>
      </div>
      <br /> <br />
      <hr />
      <br /> <br />
      <div className="user-api">
        <div className="api-heading">
          <h1>APi Call </h1>
        </div>
        <Users />
      </div>
    </>
  );
}

export default App;
