import React from "react";
const categories = [
  "Woman’s Fashion",
  "Men’s Fashion",
  "Electronics",
  "Home & Lifestyle",
  "Medicine",
  "Sports & Outdoor",
  "Baby’s & Toys",
  "Groceries & Pets",
  "Health & Beauty",
];

const SideCategories = () => {
  return (
    <div className="flex flex-col gap-4">
      {categories.map((item) => (
        <p>{item}</p>
      ))}
    </div>
  );
};
export default SideCategories;
