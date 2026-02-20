import React, { useState } from "react";

export default function Checkbox() {
  return (
    <>
      <SelectCheck boxes={["A", "B", "C", "D", "E"]} />
    </>
  );
}

function SelectCheck({ boxes }) {
    const[isChecked,setisChecked] = useState(true);    
  return (
    <> 
      <div>        
        <input type="checkbox" id="all" checked={isChecked} onChange={e=>setisChecked(e.target.checked)}/>        
        <label htmlFor="all">Select all</label>
      </div>
      <div>
        {boxes.map((item, index) => (
          <div key={index}>
            <input type="checkbox" name="" id={index} checked={isChecked}/>
            <label htmlFor={index}>{item}</label>
          </div>
        ))}
      </div>
    </>
  );
}
