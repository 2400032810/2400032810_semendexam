import React from "react";
import { createRoot } from "react-dom/client";

function MyFruits() {
  const fruits = ["Mango", "Apple", "Grapes"];
  return (
    <>
      <h1>Tasty Fruits</h1>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>I am {fruit}</li>
        ))}
      </ul>
    </>
  );
}

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<MyFruits />);
