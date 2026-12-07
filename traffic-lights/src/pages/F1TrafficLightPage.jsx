import { Link } from "react-router";
import AsyncStatus from "../components/AsyncStatus";
import F1TrafficLight from "../components/F1TrafficLight";
import SignalCard from "../components/SignalCard";
import { useTrafficLights } from "../context/TrafficLightsContext";

export default function F1TrafficLightPage() {
  const {
    currentSignal, orientation, isAutomatic, f1Signal, isF1Blocked,
    toggleF1Signal, loadStatus, loadError, reloadTrafficLights,
  } = useTrafficLights();

  return (
    <section className="space-y-5">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Світлофор F1</h1>
      {loadStatus === "loading" && (
        <AsyncStatus status="loading">Завантажуємо автомобільний сигнал…</AsyncStatus>
      )}
      {loadStatus === "error" && (
        <AsyncStatus status="error" onRetry={() => void reloadTrafficLights()}>
          Не вдалося завантажити автомобільний сигнал. {loadError}
        </AsyncStatus>
      )}
      {loadStatus === "success" && (
        <>
          <p>Сигнал F1 перемикається кожні 10 секунд, коли автомобільний сигнал дозволяє старт.</p>
          <div className="grid gap-4 md:grid-cols-2">
            <SignalCard
              title="Автомобільний світлофор"
              currentSignal={currentSignal}
              orientation={orientation}
              isAutomatic={isAutomatic}
            />
            <F1TrafficLight signal={f1Signal} blocked={isF1Blocked} onToggle={toggleF1Signal} />
          </div>
          <Link className="btn btn-outline" to="/control">Керування автомобільним світлофором</Link>
        </>
      )}
    </section>
  );
}
