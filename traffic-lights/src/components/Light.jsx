import PropTypes from "prop-types";
import { signalLabels } from "./signalLabels";

const signalClasses = {
  red: "bg-red-500",
  yellow: "bg-amber-400",
  green: "bg-emerald-500",
};

export default function Light({ tlColor = "red", active = false, onSelect, disabled = false }) {
  const Element = onSelect ? "button" : "div";
  return (
    <Element
      type={onSelect ? "button" : undefined}
      aria-pressed={onSelect ? active : undefined}
      onClick={onSelect ? () => onSelect(tlColor) : undefined}
      disabled={onSelect ? disabled : undefined}
      className="flex min-h-18 min-w-0 flex-col items-center justify-center gap-2 rounded-lg px-1 py-2 text-xs font-medium text-white enabled:cursor-pointer enabled:hover:bg-white/10 disabled:cursor-not-allowed"
    >
      <span
        aria-hidden="true"
        className={`size-9 rounded-full motion-safe:transition-opacity sm:size-11 ${signalClasses[tlColor]} ${active ? "ring-2 ring-white ring-offset-2 ring-offset-slate-900" : "opacity-35"}`}
      />
      {signalLabels[tlColor]}
    </Element>
  );
}

Light.propTypes = {
  tlColor: PropTypes.oneOf(["red", "yellow", "green"]),
  active: PropTypes.bool,
  onSelect: PropTypes.func,
  disabled: PropTypes.bool,
};
