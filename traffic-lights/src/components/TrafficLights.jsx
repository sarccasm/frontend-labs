import PropTypes from "prop-types";
import Light from "./Light";

const COLORS = ["red", "yellow", "green"];

function TrafficLights({
  currentSignal,
  orientation,
  isAutomatic,
  controlsDisabled = false,
  onSelect,
}) {
  return (
    <div role="group" aria-label={onSelect ? "Вибір сигналу" : "Сигнали світлофора"} className={`mx-auto grid w-full gap-1 rounded-2xl bg-slate-900 p-2 ${orientation === "horizontal" ? "max-w-xs grid-cols-3" : "max-w-28 grid-cols-1"}`}>
      {COLORS.map((color) => (
        <Light
          key={color}
          tlColor={color}
          active={currentSignal === color}
          disabled={isAutomatic || controlsDisabled}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

TrafficLights.propTypes = {
  currentSignal: PropTypes.oneOf(["red", "yellow", "green"]).isRequired,
  orientation: PropTypes.oneOf(["vertical", "horizontal"]).isRequired,
  isAutomatic: PropTypes.bool.isRequired,
  controlsDisabled: PropTypes.bool,
  onSelect: PropTypes.func,
};

export default TrafficLights;
