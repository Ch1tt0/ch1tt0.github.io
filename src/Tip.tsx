import "./css/tip.css"

type TipProps = {
  mouseY: number;
  mouseX: number;
}

function Tip({mouseY, mouseX}: TipProps) {
  let tipStyle = {
    position: "fixed",
    top: mouseY, 
    left: mouseX,
    width: "fit-content",
    height: "fit-content",
    backgroundColor: "gray",
    display: "block",
    pointerEvents: "none",
    padding: "0.5rem",
    border: "solid black",
  }

  return (
    <div id="Tip" style={tipStyle}>
      <h1>Name</h1>
    </div>
  );
}

export default Tip;