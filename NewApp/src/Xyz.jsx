import { useEffect, useState } from "react"; 

function Xyz() {
  const [inc, setInc] = useState(0); // State for Increment
  const [dec, setDec] = useState(0); // State for Decrement

  // 🔁 useEffect runs when either inc or dec changes
  useEffect(() => {
    console.log("Increment value:", inc);
    console.log("Decrement value:", dec);
  }, [inc,dec]);

  return (
    <>
      <h3>Welcome to XYZ page</h3>
      <p>Increment: {inc}</p>
      <p>Decrement: {dec}</p>
      <button onClick={() => setInc(inc + 1)}>Inc +</button>
      <button onClick={() => setDec(dec + 1)}>Dec -</button>
    </>
  );
}

export default Xyz;
