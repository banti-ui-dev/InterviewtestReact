import React, { useState } from "react";

export default function Checkboxnew() {
  return <SelectCheck boxes={["A", "B", "C", "D"]} />;
}

function SelectCheck({ boxes }) {
  const [selected, setSelected] = useState([]);

  // Handle individual checkbox
  const handleChange = (value) => {
    if (selected.includes(value)) {
      setSelected(selected.filter((item) => item !== value));
    } else {
      setSelected([...selected, value]);
    }
  };

  // Handle select all
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelected(boxes);
    } else {
      setSelected([]);
    }
  };

  return (
    <div>
      <h3>Selected checkboxes: {selected.length}</h3>

      <label>
        <input
          type="checkbox"
          checked={selected.length === boxes.length}
          onChange={handleSelectAll}
        />
        Select All
      </label>

      <div>
        {boxes.map((box) => (
          <div key={box}>
            <label>
              <input
                type="checkbox"
                checked={selected.includes(box)}
                onChange={() => handleChange(box)}
              />
              {box}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}