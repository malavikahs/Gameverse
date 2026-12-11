
import React from "react";
import { Link } from "react-router-dom";
import "./CategoryCard.css";

const CategoryCard = ({ category }) => {

  return (
    <Link
      to={`/category/${category.id}`}
      className="category-card"
    >
      <div className="category-image">
        <img
          src={category.image}
          alt={category.name}
        />

        <div className="category-overlay">
          <h3>{category.name}</h3>

          <p>
            {category.description}
          </p>

          <span className="explore-btn">
            Explore Games →
          </span>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;
