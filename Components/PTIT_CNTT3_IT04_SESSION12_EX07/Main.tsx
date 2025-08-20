import React from "react";
import Cart from "./Cart";

const Main: React.FC = () => {
  return (
    <main
      style={{
        flex: 1,
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "10px",
        background: "#fce4ec",
        padding: "20px",
      }}
    >
      {Array.from({ length: 12 }).map((_, index) => (
        <Cart key={index} />
      ))}
    </main>
  );
};

export default Main;
