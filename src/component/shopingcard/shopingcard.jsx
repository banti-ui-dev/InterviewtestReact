import React, { useEffect, useState } from "react";

export default function Shopingcard() {
  const [category, setCategory] = useState("all");
  const [product, setProduct] = useState([]);
  //Product fetch
  useEffect(() => {
    const fetchProduct = async () => {
      const response = await fetch("https://fakestoreapi.com/products");
      const data = await response.json();
      setProduct(data);
    };
    fetchProduct();
  }, []);

  const filteredCategory = ["all", ...new Set(product.map((p) => p.category))];
  
  const filterdProduct =
    category === "all" ? product : product.filter((p) => p.category === category);

  return (
    <div>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {filteredCategory.map((cat, index) => (
          <option key={index}>{cat}</option>
        ))}
      </select>
      <hr />
      <div>
        {filterdProduct.map((p) => (
          <div key={p.id}>
            <img src={p.image} alt={p.title} style={{ width: "100px" }} />
            <h3>
              {p.id} - {p.title}
            </h3>
            <h4 style={{ color: "gray" }}>{p.category}</h4>
            <p>{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
