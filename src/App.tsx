import { useState } from "react";
import "./css/index.css";
import Tip from "./Tip";

export function App() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  return (
    <div id="App" onMouseMove={(event) =>
      setPosition({ x: event.clientX, y: event.clientY })
    }>
      <Tip mouseX={position.x} mouseY={position.y}></Tip>
    </div>
  );
}

export default App;
