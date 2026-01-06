import React from "react";
import HeaderButton from "../buttons/Button";

export const Header = () => {
  return (
    <>
      <div className="flex justify-between p-4 align-middle">
        <span className="d-block text-white text-2xl cursor-pointer">
          ASK AI
        </span>
        <div className="header-buttons flex gap-2">
          <HeaderButton isPrimary={true} buttonText="Login" />
          <HeaderButton isPrimary={false} buttonText="Sign Up" />
        </div>
      </div>
    </>
  );
};
