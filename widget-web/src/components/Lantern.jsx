export default function Lantern({ size = 32, pulse = false }) {
  return (
    <div
      className="relative flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      {pulse && (
        <span className="absolute inset-0 rounded-full bg-gold/40 animate-pulseGlow" />
      )}
      <div
        className="relative rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <span
          className="rounded-full bg-gold"
          style={{ width: size * 0.28, height: size * 0.28 }}
        />
      </div>
    </div>
  );
}