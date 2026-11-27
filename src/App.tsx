import { Header } from "./components/Header";
import { InfoCard } from "./components/InfoCard";
import { Panel } from "./components/Panel";

export default function App() {
  const lessonNumber = 1;

  return (
    <>
      <Header title="R3F Basics" />

      <main style={{ padding: 24 }}>
        <p style={{ color: "gray", fontSize: 14 }}>
          Lesson {lessonNumber} of 5
        </p>
        <p>2 + 3 = {2 + 3}</p>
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
          ></InfoCard>
        </Panel>
      </main>
    </>
  );
}
