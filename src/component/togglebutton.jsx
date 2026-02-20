import React, { useState } from 'react'

export default function Togglebutton() {
    const[active, setActive] = useState(true)
    const statusHandler = ()=>{
        setActive(!active)
    }
  return (    
    <div>
      <h3>Status : {active ? "active" : "Inactive"}</h3>
      <button onClick={statusHandler}>Change the status</button>
    </div>
  )
}
