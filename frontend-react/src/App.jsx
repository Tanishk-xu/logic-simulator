import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [gate, setGate] = useState("AND");
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [result, setResult] = useState("0");

  // 🔥 Backend call
  const calculate = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8081/calc", {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: `${gate} ${a} ${b}`,
      });

      const data = await response.text();
      setResult(data);
    } catch {
      setResult("Error");
    }
  };

  // 💾 Save circuit
  const saveCircuit = () => {
    localStorage.setItem("circuit", JSON.stringify({ gate, a, b }));
    alert("Saved!");
  };

  // 🔄 Load circuit
  const loadCircuit = () => {
    const data = JSON.parse(localStorage.getItem("circuit"));
    if (data) {
      setGate(data.gate);
      setA(data.a);
      setB(data.b);
    }
  };

  // 🧠 Truth Table Generator
  const getTruthTable = () => {
    const rows = [];
    const inputs = gate === "NOT" ? [0, 1] : [0, 1];

    for (let i of inputs) {
      if (gate === "NOT") {
        rows.push([i, "-", logic(gate, i, 0)]);
      } else {
        for (let j of inputs) {
          rows.push([i, j, logic(gate, i, j)]);
        }
      }
    }
    return rows;
  };

  // 🧠 Local logic (for table)
  const logic = (g, x, y) => {
    switch (g) {
      case "AND": return x & y;
      case "OR": return x | y;
      case "XOR": return x ^ y;
      case "NAND": return !(x & y) ? 1 : 0;
      case "NOR": return !(x | y) ? 1 : 0;
      case "NOT": return !x ? 1 : 0;
      default: return 0;
    }
  };

  return (
    <div className="app">

      <h1>⚡ Digital Logic Simulator</h1>

      {/* Gate Select */}
      <select value={gate} onChange={(e) => setGate(e.target.value)}>
        <option>AND</option>
        <option>OR</option>
        <option>XOR</option>
        <option>NAND</option>
        <option>NOR</option>
        <option>NOT</option>
      </select>

      {/* Inputs */}
      <div className="inputs">
        <button onClick={() => setA(a === 0 ? 1 : 0)}>A: {a}</button>

        {gate !== "NOT" && (
          <button onClick={() => setB(b === 0 ? 1 : 0)}>B: {b}</button>
        )}
      </div>

      {/* 🔌 Circuit */}
      <div className="circuit">

        <div className="wire">{a}</div>

        {gate !== "NOT" && <div className="wire">{b}</div>}

        <div className="gate-shape">{gate}</div>

        <div className={`led ${result === "1" ? "on" : "off"}`}>
          {result}
        </div>

      </div>

      {/* Buttons */}
      <button onClick={calculate}>Calculate</button>
      <button onClick={saveCircuit}>Save</button>
      <button onClick={loadCircuit}>Load</button>

      {/* 🧠 Truth Table */}
      <h2>Truth Table</h2>
      <table>
        <thead>
          <tr>
            <th>A</th>
            {gate !== "NOT" && <th>B</th>}
            <th>Output</th>
          </tr>
        </thead>

        <tbody>
          {getTruthTable().map((row, i) => (
            <tr key={i}>
              <td>{row[0]}</td>
              {gate !== "NOT" && <td>{row[1]}</td>}
              <td>{row[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;