import React, { useMemo, useState } from 'react'
const ecalc = (num)=>{
  console.time("time taken")
    let total = 0;
    for( let i=0;i<10000000;i++){
      total+=i
    }
    console.timeEnd("time taken")
  return total+num
}
export default function Memoization() {
  const[number,setNumber] = useState(0)
  const[count,setCount] = useState(0)

  const result = useMemo(()=>{
    return ecalc(number);
  },[number])

  // const result = ecalc(number);
  return (
    <div>
        <h3>Result : {result}</h3>
        <button onClick={()=>setNumber(number+1)}>Change number {number}</button>
        <button onClick={()=>setCount(count+1)}>For state update {count}</button>
    </div>
  )
}