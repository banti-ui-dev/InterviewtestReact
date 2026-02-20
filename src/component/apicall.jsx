import React, { useEffect, useState } from 'react'

export default function Apicall() {
  const[data,setData] = useState([])
  const[search,setSearch] = useState("")
  useEffect(()=>{
    const fetchData = async()=>{
      try{
        const res = await fetch("https://fakestoreapi.com/products")
        const getData = await res.json();
        setData(getData)
      }
      catch(err){
        console.log(err);        
      }
    };
    fetchData();
  },[])
  const selectedData = search ? data.filter(i=>i.id===Number(search)) : data
  return (
    <div>
      <input type="number" value={search} onChange={e=>setSearch(e.target.value)}/>
      <table border="1">
        <tbody>
          {selectedData.map(item=>(
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.title}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
