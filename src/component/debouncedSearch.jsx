import React, { useEffect, useState } from "react";

export default function SearchComponent() {
  const [data, SetData] = useState([]);
  const [loading, SetLoading] = useState(false);
  const [error, SetError] = useState(null);
  const [query, setQuery] = useState("");
  useEffect(() => {
    if (!query) return;
    const timer = setTimeout(() => {
      const fetchData = async () => {
        try {
          SetLoading(true);
          SetError(null);
          const response = await fetch(
            `https://jsonplaceholder.typicode.com/users/?name_like=${query}`,
          );
          if (!response.ok) {
            throw new Error("API Error");
          }
          const result = await response.json();
          SetData(result);
        } catch (err) {
          SetError(err.message);
        } finally {
          SetLoading(false);
        }
      };
      fetchData();
    }, 500);
    return ()=>clearTimeout(timer)
  }, [query]);

  return (
    <>
      <input
        type="text"
        placeholder="Search here"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <table border={1}>
        {error && <p>{error}</p>}
        {loading && <p>Loading .......</p>}
        {data.map((item) => (
          <tr key={item.id}>
            <td>{item.name}</td>
          </tr>
        ))}
      </table>
    </>
  );
}
