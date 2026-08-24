import Lantern from "./Lantern";

export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 h-40">
      <Lantern size={30} pulse />
      <p className="text-xs text-ink/50">Chargement...</p>
    </div>
  );
}