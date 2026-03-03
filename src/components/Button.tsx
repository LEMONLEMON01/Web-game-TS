import React from "react";

type SizeType = "small" | "middle" | "large";
type ColorType = "primary" | "secondary";

interface ButtonProps {
  size: SizeType;
  color: ColorType;
  title: string;
  onClick: () => void;
  disabled?: boolean;
  children?: React.JSX.Element;
}

export const Button = (props: ButtonProps) => {
  const { size, color, title, onClick, disabled = false, children} = props;
  const defaultClass =
    "flex items-center rounded-2 h-[40px] w-[max-content] px-4 py-2 cursor-pointer shadow-md";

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

  return <>
  <div className={defaultClass + " " + classes.sizes[size] + " " + classes.colors[color].button + (disabled ? " " + classes.disabled.button : "")} onClick ={handleClick}>
  <span className={classes.colors[color].text}>{title}</span>
    </div>
  </>;
};

export default Button;
