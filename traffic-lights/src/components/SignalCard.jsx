import PropTypes from "prop-types";
import TrafficLights from "./TrafficLights";
import { signalLabels } from "./signalLabels";

export default function SignalCard({ title = "Сигнал світлофора", currentSignal, orientation, isAutomatic, controlsDisabled, onSelect }) {
  return (
    <section className="card min-w-0 border border-base-300 bg-base-100">
      <div className="card-body items-center gap-4 p-4 text-center sm:p-6">
        <h2 className="card-title">{title}</h2>
        <p className="badge badge-neutral h-auto py-1" role="status">
          Активний сигнал: {signalLabels[currentSignal]}
        </p>
        <TrafficLights
          currentSignal={currentSignal}
          orientation={orientation}
          isAutomatic={isAutomatic}
          controlsDisabled={controlsDisabled}
          onSelect={onSelect}
        />
        {onSelect && isAutomatic && (
          <p className="text-sm">Зупиніть автоматичний режим, щоб вибрати сигнал вручну.</p>
        )}
      </div>
    </section>
  );
}

SignalCard.propTypes = {
  title: PropTypes.string,
  currentSignal: PropTypes.oneOf(["red", "yellow", "green"]).isRequired,
  orientation: PropTypes.oneOf(["vertical", "horizontal"]).isRequired,
  isAutomatic: PropTypes.bool.isRequired,
  controlsDisabled: PropTypes.bool,
  onSelect: PropTypes.func,
};
