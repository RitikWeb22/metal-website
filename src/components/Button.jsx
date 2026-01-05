import React from "react";
import { NavLink } from "react-router-dom";

const Button = ({ title, bgColor, color, link }) => {
  return (
    <NavLink to={`/${link}`}>
      <button
        className={`text-xs ${bgColor} ${color} px-5 py-2 rounded-2xl cursor-pointer active:scale-95 capitalize `}
      >
        {title}
      </button>
    </NavLink>
  );
};

export default Button;
