import React, { useState } from 'react'

export default function Table() {
  const initialTasks = [
    {
      id: 1,
      name: "Build Login Page",
      upvotes: 15,
      publisheddate: "2026-02-10",
    },
    {
      id: 2,
      name: "Fix Navbar Bug",
      upvotes: 8,
      publisheddate: "2026-02-12",
    },
    {
      id: 3,
      name: "Optimize Dashboard",
      upvotes: 30,
      publisheddate: "2026-02-08",
    },
  ];
  const[task,setTask] = useState(initialTasks)
  const handleUpvoted = ()=>{
    const sorted = [...task].sort((a,b)=> b.upvotes-a.upvotes)
    setTask(sorted)
  }
  const handleDate = ()=>{
    const sorted = [...task].sort((a,b)=> new Date(b.publisheddate)-new Date(a.publisheddate))
    setTask(sorted)
  }

  return (
    <div>
      <h3>table controlled by button</h3>
      <button onClick={handleUpvoted}>sort by Upvotes</button>
      <button onClick={handleDate}>sort by Date</button>
      <hr />
      <table border="1" style={{borderCollapse:"collapse"}}>
        <tbody>
          <tr>
            <td>ID</td>
            <td>Name</td>
            <td>Upvotes</td>
            <td>Date</td>
          </tr>
          {task.map(item=>(
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.upvotes}</td>
              <td>{item.publisheddate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
