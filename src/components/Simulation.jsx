import { useEffect, useRef, useState } from "react";
import { BallManager } from "../game/classes/BallManager";
import { WIDTH } from "../game/constants";
import { pad } from "../game/padding";

export function Simulation() {
  const canvasRef = useRef(null);

  const [outputs, setOutputs] = useState({
    0: [],
    1: [],
    2: [],
    3: [],
    4: [],
    5: [],
    6: [],
    7: [],
    8: [],
    9: [],
    10: [],
    11: [],
    12: [],
    13: [],
    14: [],
    15: [],
    16: [],
    17: [],
  });

  async function simulate(ballManager) {
    while (true) {
      ballManager.addBall(
        pad(WIDTH / 2 + 20 * (Math.random() - 0.5))
      );
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  }

  useEffect(() => {
    if (!canvasRef.current) return;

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

    return () => {
      ballManager.stop();
    };
  }, []);

  return (
    <div style={{ display: "flex" }}>
      {/* Output panel */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        <pre>{JSON.stringify(outputs, null, 2)}</pre>
      </div>

      {/* Canvas panel */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        <canvas ref={canvasRef} width="800" height="800"></canvas>
      </div>
    </div>
  );
}

