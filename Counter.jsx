import { useState } from "react"
export const Counter = () => {
  const [number, setNumber] = useState(0)

  function handleIncrease() {
    setNumber(number + 1)
  }

  function handleDecrease() {
    setNumber(number - 1)
  }

  function handleReset(){
    setNumber(0)
  }

  function handleIncBy5(){
    setNumber((prev)=>{
      return prev + 5
    })
  }
  return (
    <div>
      <h1>Counter App with React</h1>
      <p style={{ fontSize: "50px", color: number >= 0 ? "black" : "red" }}>{number}</p>
      <div className="buttonContainer">
        <button onClick={handleIncrease}>Increase</button>
        <button onClick={handleDecrease}>Decrease</button>
        <button onClick={handleReset}>Reset</button>
        <button onClick={handleIncBy5}>Increase by 5</button>
      </div>
    </div>
  )
}