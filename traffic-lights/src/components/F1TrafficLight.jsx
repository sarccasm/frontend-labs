import PropTypes from "prop-types";

const lamps = [
  { signal: "stop", label: "Стоп", color: "bg-red-500" },
  { signal: "start", label: "Старт", color: "bg-emerald-500" },
];

export default function F1TrafficLight({ signal, blocked, onToggle }) {
  return (
    <section className="card min-w-0 border border-base-300 bg-base-100">
      <div className="card-body items-center gap-4 p-4 text-center sm:p-6">
        <h2 className="card-title">Стартовий світлофор F1</h2>
        <p className="badge badge-neutral h-auto py-1" role="status">
          Сигнал F1: {signal === "stop" ? "Стоп" : "Старт"}
        </p>
        <div className="grid gap-3 rounded-2xl bg-slate-900 p-3 text-white" aria-hidden="true">
          {lamps.map((lamp) => (
            <div key={lamp.signal} className="grid justify-items-center gap-2 px-4 py-1 text-xs">
              <span className={`size-10 rounded-full ${lamp.color} ${signal === lamp.signal ? "ring-2 ring-white ring-offset-2 ring-offset-slate-900" : "opacity-35"}`} />
              {lamp.label}
            </div>
          ))}
        </div>
        <button
          type="button"
          className="btn btn-primary"
          disabled={blocked}
          aria-describedby={blocked ? "f1-block-reason" : undefined}
          onClick={onToggle}
        >
          {signal === "stop" ? "Увімкнути «Старт»" : "Увімкнути «Стоп»"}
        </button>
        {blocked && (
          <p id="f1-block-reason" className="text-sm" role="status">
            Керування заблоковано, поки автомобільний світлофор зелений.
          </p>
        )}
      </div>
    </section>
  );
}

F1TrafficLight.propTypes = {
  signal: PropTypes.oneOf(["stop", "start"]).isRequired,
  blocked: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
};
