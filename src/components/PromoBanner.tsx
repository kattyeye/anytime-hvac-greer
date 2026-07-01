import { ACCENT } from "@/config/site";

interface Props {
  onDismiss: () => void;
}

export default function PromoBanner({ onDismiss }: Props) {
  return (
    <div className={`${ACCENT.bg} text-white py-2.5 px-6 text-center text-sm font-semibold tracking-wide`}>
      🌿 <span className="font-black">SPRING SPECIAL:</span> $75 Preventive Maintenance & System Check-Up —{" "}
      <a href="#quote" className="underline underline-offset-2 hover:no-underline font-bold">
        Book Now →
      </a>
      <button
        onClick={onDismiss}
        className="absolute right-4 top-1/2 -translate-y-1/2 opacity-70 hover:opacity-100 transition-opacity"
        aria-label="Dismiss"
      >
        ✕
      </button>
    </div>
  );
}
