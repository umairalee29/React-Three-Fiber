export function Floor() {
  return (
    <mesh rotation-x={-Math.PI / 2} receiveShadow>
      <planeGeometry args={[10, 10]} />
      <meshStandardMaterial color="#d6c7a1" />
    </mesh>
  );
}
