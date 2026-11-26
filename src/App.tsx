import { Header } from "./components/Header";

export default function App() {
  const lessonNumber = 1;

  return (
    <>
      <Header />

      <main style={{ padding: 24 }}>
        <p style={{ color: "gray", fontSize: 14 }}>
          Lesson {lessonNumber} of 5
        </p>
        <p>2 + 3 = {2 + 3}</p>
      </main>
    </>
  );
}
