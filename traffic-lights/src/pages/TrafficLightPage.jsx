import { Link } from "react-router";
import { useAuth } from "../auth/AuthContext";
import AsyncStatus from "../components/AsyncStatus";
import SignalCard from "../components/SignalCard";
import { useTrafficLights } from "../context/TrafficLightsContext";

export default function TrafficLightPage() {
  const { isAuthenticated } = useAuth();
  const { currentSignal, orientation, isAutomatic, loadStatus, loadError, reloadTrafficLights } = useTrafficLights();

  return (
    <section className="space-y-5">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Світлофор</h1>
      {loadStatus === "loading" && (
        <AsyncStatus status="loading">Завантажуємо сигнал із сервера…</AsyncStatus>
      )}
      {loadStatus === "error" && (
        <AsyncStatus status="error" onRetry={() => void reloadTrafficLights()}>
          Не вдалося завантажити сигнал. {loadError}
        </AsyncStatus>
      )}
      {loadStatus === "success" && (
        <SignalCard currentSignal={currentSignal} orientation={orientation} isAutomatic={isAutomatic} />
      )}
      <Link className="btn btn-primary" to="/control">
        {isAuthenticated ? "Відкрити керування" : "Увійти для керування"}
      </Link>
    </section>
  );
}
