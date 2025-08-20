import React from "react";
import Header from "./Header";
import Navbar from "./Navbar";
import Menu from "./Menu";
import Article from "./Article";
import Main from "./Main";

const UserLayout: React.FC = () => {
  return (
    <div>
      <Header />
      <Navbar />
      <div style={{ display: "flex" }}>
        <Menu />
        <Main />
        <Article />
      </div>
    </div>
  );
};

export default UserLayout;
