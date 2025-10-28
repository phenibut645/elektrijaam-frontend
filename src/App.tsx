import React from "react";
import SeadmedList from "./components/SeadmedList";
import LisaSeadeForm from "./components/LisaSeadeForm";
import ArvedList from "./components/ArvedList";

function App() {
  return (
    <div style={{ margin: "2rem" }}>
      <h1>Elektrijaam – juhtimissüsteem</h1>
      <LisaSeadeForm />
      <hr />
      <SeadmedList />
      <hr />
      <ArvedList />
    </div>
  );
}

export default App;
