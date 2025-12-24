import React from "react";
import { Link } from "react-router-dom";
import "./btn.css"; // Optional external CSS file

const Btn = () => {
  return (
    <Link to="/menu" className="vertical-menu-link">
      Menu
    </Link>
  );
};

export default Btn;
