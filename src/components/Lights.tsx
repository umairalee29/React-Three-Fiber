export function Lights() {
  return (
    <>
      <hemisphereLight args={["#ffffff", "#8d8d8d", 0.6]} />
      <directionalLight position={[3, 5, 2]} intensity={2} />
    </>
  );
}
