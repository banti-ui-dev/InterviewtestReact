import React from 'react'

export default function Child({props}) {
  return (
    <div>
        <p style={{color:"red", margin:0}}><b>Name : </b>{props.name}</p>
        <p style={{color:"green", margin:0}}><b>Designation : </b>{props.role}</p>
    </div>
  )
}
