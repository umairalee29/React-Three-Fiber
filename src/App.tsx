import { useState } from "react";
import { Header } from "./components/Header";
import { InfoCard } from "./components/InfoCard";
import { Panel } from "./components/Panel";
import { ColorButton } from "./components/ColorButton";

type BoxColor = "orange" | "hotpink" | "royalblue";

export default function App() {
  const lessonNumber = 1;
  const [clicks, setClicks] = useState(0);
  const [color, setColor] = useState<BoxColor>("orange");

  return (
    <>
      <Header title="R3F Basics" />

      <main style={{ padding: 24 }}>
        <p style={{ color: "gray", fontSize: 14 }}>
          Lesson {lessonNumber} of 5
        </p>
        <p>2 + 3 = {2 + 3}</p>
        <button
          onClick={() => {
            setClicks(clicks + 1);
          }}
        >
          CLicked {clicks} times
        </button>
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: 8,
            background: color,
            margin: "16px 0 8px",
          }}
        >
          <p>Selected color: {color}</p>

          <ColorButton
            color="orange"
            selected={color === "orange"}
            onPick={(c) => setColor(c as BoxColor)}
          />
          <ColorButton
            color="hotpink"
            selected={color === "hotpink"}
            onPick={(c) => setColor(c as BoxColor)}
          />
          <ColorButton
            color="royalblue"
            selected={color === "royalblue"}
            onPick={(c) => setColor(c as BoxColor)}
          />
        </div>
        <Panel title="What I've learned">
          <InfoCard
            title="Components"
            description="A funtion that returns JSX"
            done={true}
          ></InfoCard>
          <InfoCard
            title="Props"
            description="Input passed from a parent component."
            done
          ></InfoCard>
          <InfoCard
            title="State"
            description="Data that changes, so React redraws the screen."
            done={true}
          ></InfoCard>
        </Panel>
      </main>
    </>
  );
}
