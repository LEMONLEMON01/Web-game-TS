import timurImg from "../assets/timur-AC.png";
import Bar from "./Bar";

export interface TimurNeeds {
  food: number;
  sleep: number;
  fun: number;
  health: number;
}

interface TimurProps {
  needs?: Partial<TimurNeeds>;
}

const defaults: TimurNeeds = {
  food: 70,
  sleep: 60,
  fun: 55,
  health: 100,
};

const Timur = ({ needs }: TimurProps) => {
  const { food, sleep, fun, health } = { ...defaults, ...needs };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-row gap-4">
        <Bar label="Hunger" value={food} fillClassName="bg-indigo-400" />
        <Bar label="Sleep" value={sleep} fillClassName="bg-indigo-400" />
        <Bar label="Entertainment" value={fun} fillClassName="bg-indigo-400" />
        <Bar label="Health" value={health} fillClassName="bg-indigo-400" />
      </div>
      <div>
        <img
          src={timurImg}
          alt="Тимур"
          className="w-[100px] drop-shadow-md"
        />
      </div>
      
    </div>
  );
};

export default Timur;
