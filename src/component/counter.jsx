import React, { useState } from 'react'

export default function Counter() {
  const[counter,setCounter]=useState(0)
  const increment = ()=> setCounter(counter+1)
  const decrement = ()=> counter<=0 ? setCounter(counter) : setCounter(counter-1)
  const reset = ()=> setCounter(0)
  return (
    <div>
      <h3>Count: {counter}</h3>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}
