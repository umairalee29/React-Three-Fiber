export function Lights() {
  return (
    <>
      <hemisphereLight args={["#ffffff", "#8d8d8d", 0.6]} />

      <directionalLight
        position={[4, 6, -2]}
        intensity={2}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />
    </>
  );
}
