import React from "react";

const styles = {
  primary:
    "bg-white text-black px-4 py-2 rounded-md hover:bg-neutral-200 transition-colors font-semibold cursor-pointer",
  secondary:
    "bg-neuteral text-white border border-gray-300 px-4 py-2 rounded-md transition-colors font-medium cursor-pointer",
};

const HeaderButton = ({ isPrimary, buttonText }) => {
  const btnClass = isPrimary ? styles.primary : styles.secondary;

  return <button className={btnClass}>{buttonText}</button>;
};

export default HeaderButton;
