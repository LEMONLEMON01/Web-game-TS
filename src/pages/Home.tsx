import { useState } from "react";
import Button from "../components/Button";
import { Link, NavLink } from "react-router-dom";

const Home = () => {
  const [setVisible, setIsVisible] = useState(false);

  const f1 = () => {
    setIsVisible(true);
    console.log("you clicked me!");
  };

  return (
    <div
      className="
    flex-1
    text-center
    bg-[url('./src/assets/bckg.png')] bg-cover bg-center h-136 w-full scale-100
    font-nunito
    "
    >
      <div className="flex flex-col justify-center items-center h-100 gap-4 translate-y-10">
        <img src="./src/assets/logo.png" className="w-[300px] drop-shadow-md"></img>
        <Link to="/game">
          <Button color="primary" size="small" title="Play" onClick={f1}></Button>
        </Link>
        <Button color="primary" size="small" title="Play" disabled={true} onClick={f1}></Button>
      </div>
    </div>
  );
};

export default Home;
