import { useEffect, useRef, useState } from "react";
import { BallManager } from "../game/classes/BallManager";
import { WIDTH } from "../game/constants";
import { pad } from "../game/padding";
import { useNavigate } from "react-router-dom";
import { Simulate } from "../components/Simulate";
//import { Quotes, FoundIssue } from "../components";

export function Home() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);

  const [outputs, setOutputs] = useState({
    0: [], 1: [], 2: [], 3: [], 4: [],
    5: [], 6: [], 7: [], 8: [], 9: [],
    10: [], 11: [], 12: [], 13: [], 14: [],
    15: [], 16: [], 17: [],
  });

  async function simulate(ballManager) {
    while (true) {
      ballManager.addBall(pad(WIDTH / 2 + 20 * (Math.random() - 0.5)));
      await new Promise((res) => setTimeout(res, 1000));
    }
  }

  useEffect(() => {
    if (canvasRef.current) {
      const ballManager = new BallManager(
        canvasRef.current,
        (index, startX) => {
          setOutputs((prev) => ({
            ...prev,
            [index]: [...prev[index], startX],
          }));
        }
      );

      simulate(ballManager);

      return () => ballManager.stop();
    }
  }, []);

  return (
    <div>
      <div className="flex flex-col lg:flex-row items-center justify-between">
        <Simulate />
      </div>
    </div>
  );
}

