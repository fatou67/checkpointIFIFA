
import React from "react";
import PlayersList from "./Playerlist";
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  return (
    <div className="App">
      <h1 style={{ textAlign: "center", margin: "20px 0" }}>Player List</h1>
      <PlayersList />
    </div>
  );
}

export default App;
