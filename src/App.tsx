import { useState } from "react";
import { Header } from "./components/Header";
import { InfoCard } from "./components/InfoCard";
import { Panel } from "./components/Panel";
import { ColorButton } from "./components/ColorButton";
import { BOX_COLORS, type BoxColor } from "./color";
import { BoxScene } from "./components/BoxScene";

interface LearnedTopic {
  id: string;
  title: string;
  description: string;
  done: boolean;
}

const TOPICS: LearnedTopic[] = [
  {
    id: "components",
    title: "Components",
    description: "A function that returns JSX.",
    done: true,
  },
  {
    id: "props",
    title: "Props",
    description: "Inputs passed from a parent component.",
    done: true,
  },
  {
    id: "state",
    title: "State",
    description: "Data that changes, so React redraws the screen.",
    done: true,
  },
  {
    id: "lists",
    title: "Lists",
    description: "Build UI from an array with map and key.",
    done: true,
  },
];

export default function App() {
  const lessonNumber = 1;
  const [clicks, setClicks] = useState(0);
  const [color, setColor] = useState<BoxColor>("orange");
  const [isBig, setIsBig] = useState(false);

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
        <p>Selected color: {color}</p>

        {BOX_COLORS.map((c) => (
          <ColorButton
            key={c}
            color={c}
            selected={c === color}
            onPick={setColor}
          />
        ))}

        <button onClick={() => setIsBig(!isBig)} style={{ marginLeft: 8 }}>
          {isBig ? "Smaller" : "Bigger"}
        </button>

        <BoxScene color={color} isBig={isBig} />

        <div style={{ marginTop: 24 }}>
          <Panel title="What I've learned">
            {TOPICS.map((topic) => (
              <InfoCard
                key={topic.id}
                title={topic.title}
                description={topic.description}
                done={topic.done}
              ></InfoCard>
            ))}
          </Panel>
        </div>
      </main>
    </>
  );
}
