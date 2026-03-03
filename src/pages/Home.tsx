import { useState } from "react";
import Button from "../components/Button";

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
      <div className="flex justify-center items-center h-40 gap-4">
        <Button color="primary" size="small" title="Play" onClick={f1}></Button>
        <Button color="primary" size="small" title="Play" disabled={true} onClick={f1}></Button>
      </div>
    </div>
  );
};

export default Home;
