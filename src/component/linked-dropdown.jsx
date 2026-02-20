import React, { useState } from 'react'

export default function Linkeddropdown() {
  const data = [
    { country: "India", cities: ["Delhi", "Mumbai", "Bangalore"] },
    { country: "USA", cities: ["New York", "Chicago", "Los Angeles"] },
    { country: "Canada", cities: ["Toronto", "Vancouver", "Montreal"] },
    { country: "Nepal", cities: ["city01", "city02", "city03"] },
  ];
  const[country, setCountry] = useState("India")
  const selectedCountry = data.find((item) => item.country === country)
  return (
    <div>
       <select value={country} onChange={e=>setCountry(e.target.value)}>
        {data.map((c,i)=>(
          <option key={i}>{c.country}</option>
        ))}
       </select>
       {selectedCountry && (
        <select>
          {selectedCountry.cities.map((item,i) => (
            <option key={i}>{item}</option>
          ))}
        </select>
       )}
    </div>
  )
}
