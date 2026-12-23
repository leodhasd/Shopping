
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Category.css";

const Category = () => {
  const [cot, setCot] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/add")
      .then((res) => {
        setCot(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const categories = Object.values(
    cot.reduce((acc, item) => {
      if (item.category && !acc[item.category]) {
        acc[item.category] = { name: item.category, image: item.image };
      }
      return acc;
    }, {})
  );

  const handleCategoryClick = (categoryName) => {
    navigate(`/shop?category=${encodeURIComponent(categoryName)}`);
  };

  return (
    <>
      <div className="category-container">
        <h1>Shop by Category</h1>
        <div className="category-grid">
          {categories.map((item) => (
            <div
              className="category-card"
              key={item.name}
              onClick={() => handleCategoryClick(item.name)}
              style={{ cursor: "pointer" }}
            >
              {item.image && <img src={item.image} alt={item.name} />}
              <p>{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Category;
