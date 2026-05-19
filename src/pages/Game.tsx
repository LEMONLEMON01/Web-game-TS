import { useEffect, useState } from "react";
import Timur, { type TimurNeeds } from "../components/Timur";
import Button from "../components/Button";
import Modal from "../components/Modal.tsx"

const initialNeeds: TimurNeeds = {
  food: 70,
  sleep: 60,
  fun: 55,
  health: 100,
};

const TICK_MS = 1000;
const TICK_MIN = 60000;
const DECAY = {
  food: 3,
  sleep: 1,
  fun: 2,
  health: 0,
};

const clampNeed = (n: number, delta: number) =>
  Math.min(100, Math.max(0, n + delta));

const getFoodEnergy = (itemName: string): number => {
  switch (itemName.toLowerCase()) {
    case "can cola":
      return 5;
    case "0.5 bottle cola":
      return 10;
    case "1l bottle cola":
      return 20;
    default:
      if (itemName.toLowerCase().includes("pizza")) return 25;
      if (itemName.toLowerCase().includes("burger")) return 20;
      if (itemName.toLowerCase().includes("salad")) return 15;
      return 10;
  }
};

const Game = () => {
  const [needs, setNeeds] = useState<TimurNeeds>(initialNeeds);
  const [lastUpdate, setLastUpdate] = useState(Date.now());
  const [modalClose, modalOpen] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      const now = Date.now();
      const minutes = (now - lastUpdate) / TICK_MIN;
      setNeeds((n) => ({
        food: clampNeed(n.food, -DECAY.food * minutes),
        sleep: clampNeed(n.sleep, -DECAY.sleep * minutes),
        fun: clampNeed(n.fun, -DECAY.fun * minutes),
        health: clampNeed(n.health, -DECAY.health * minutes),
      }));
      setLastUpdate(now);
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [lastUpdate]);

  const handleFoodSelection = (itemName: string, fulfillment: number) => {
  setNeeds((n) => ({
    ...n,
    food: clampNeed(n.food, fulfillment)
  }));
  
  modalOpen(false);
};

  const handleFeedButton = () => {
    modalOpen(true);
  }

  return (
    <div className="flex h-100 flex-col items-center justify-center text-center font-nunito">
      <h1>Game!!!</h1>
      <Timur needs={needs} />
      <div className="mt-4 flex flex-row items-center gap-4">
        <Button
          color="primary"
          size="small"
          title="Feed"
          onClick={handleFeedButton}
        />
        <Button
          color="primary"
          size="small"
          title="Sleep"
          onClick={() =>
            setNeeds((n) => ({ ...n, sleep: clampNeed(n.sleep, 20) }))
          }
        />
        <Button
          color="primary"
          size="small"
          title="He-he"
          onClick={() =>
            setNeeds((n) => ({ ...n, fun: clampNeed(n.fun, 15) }))
          }
        />
      </div>

      <Modal
        isOpen={modalClose}
        onClose={() => modalOpen(false)}
        onSelectFood={handleFoodSelection}
      />
    </div>
  );
};

export default Game;