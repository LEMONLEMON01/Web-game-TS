import React from "react";

type SizeType = "small" | "middle" | "large";
type ColorType = "primary" | "secondary";
type ButtonType = "button" | "submit" | "reset";

interface ButtonProps {
  size: SizeType;
  color: ColorType;
  title: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: ButtonType;
  children?: React.JSX.Element;
}

export const Button = (props: ButtonProps) => {
  const { 
    size, 
    color, 
    title, 
    onClick, 
    disabled = false, 
    type = "button",
    children
  } = props;
  
  const defaultClass =
    "flex items-center rounded-2 h-[40px] w-[max-content] px-4 py-2 cursor-pointer shadow-md font-nunito";

  const classes = {
    colors: {
      primary: {
        button: "bg-[#94c1fd]",
        text: "text-white",
      },
      secondary: {
        button: "bg-white",
        text: "text-[#94c1fd]",
      },
    },
    sizes: {
      small: "rounded-[10px] font nunito",
      middle: "rounded-[14px] font nunito",
      large: "rounded-[16px] font nunito",
    },
    disabled: {
      button: "bg-[#94c1fd]/50 cursor-not-allowed",
    },
  };

  const handleClick = () => {
    if(!disabled && onClick){
      onClick();
    }
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={defaultClass + " " + classes.sizes[size] + " " + classes.colors[color].button + (disabled ? " " + classes.disabled.button : "")}
      onClick={handleClick}
    >
      <span className={classes.colors[color].text}>{title}</span>
      {children}
    </button>
  );
};

export default Button;