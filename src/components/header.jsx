import React from "react";

function Header() {
  return (
    <div>
      <div className="w-full flex justify-between">
        <div className=""></div>
        <div className="w-[50%] h-[60px] flex justify-between align-center items-center text-[17px]">
          <p>Home</p>
          <p>Projects</p>
          <p>About</p>
          <p>Experience</p>
          <p>Blog</p>
          <p>Contact</p>
        </div>
        <div></div>
      </div>
    </div>
  );
}

export default Header;
