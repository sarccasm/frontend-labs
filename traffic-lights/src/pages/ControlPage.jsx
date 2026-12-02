import AsyncStatus from "../components/AsyncStatus";
import StatsBar from "../components/StatsBar";
import SignalCard from "../components/SignalCard";
import { useTrafficLights } from "../context/TrafficLightsContext";

export default function ControlPage() {
  const {
    currentSignal,
    clicks,
    totalClicks,
    orientation,
    isAutomatic,
    selectSignal,
    startAutomatic,
    stopAutomatic,
    toggleOrientation,
    loadStatus,
    loadError,
    reloadTrafficLights,
    saveStatus,
    saveError,
    saveCurrentSignal,
  } = useTrafficLights();

  const isReady = loadStatus === "success";
  const isSaving = saveStatus === "loading";

  return (
    <section className="space-y-5">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Керування світлофором</h1>

      {loadStatus === "loading" && (
        <AsyncStatus status="loading">Завантажуємо сигнал. Керування стане доступним після завантаження.</AsyncStatus>
      )}
      {loadStatus === "error" && (
        <AsyncStatus status="error" onRetry={() => void reloadTrafficLights()}>
          Не вдалося завантажити сигнал. Керування недоступне. {loadError}
        </AsyncStatus>
      )}
      {isReady && (
        <AsyncStatus status="success">
          Сигнал завантажено. Щоб записати зміни на сервері, збережіть поточний сигнал.
        </AsyncStatus>
      )}

      <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <SignalCard
          currentSignal={currentSignal}
          orientation={orientation}
          isAutomatic={isAutomatic}
          controlsDisabled={!isReady}
          onSelect={selectSignal}
        />

        <StatsBar
          clicks={clicks}
          totalClicks={totalClicks}
          currentSignal={currentSignal}
          orientation={orientation}
          isAutomatic={isAutomatic}
          controlsDisabled={!isReady}
          onToggleOrientation={toggleOrientation}
          onStart={startAutomatic}
          onStop={stopAutomatic}
        />
      </div>

      <section className="card border border-base-300 bg-base-100">
        <div className="card-body gap-4 p-4 sm:p-6">
          <h2 className="card-title">Збереження на сервері</h2>
          <button
            type="button"
            className="btn btn-primary w-fit max-w-full whitespace-normal"
            onClick={() => void saveCurrentSignal()}
            disabled={!isReady || isSaving}
          >
            {isSaving ? "Зберігаємо…" : "Зберегти поточний сигнал"}
          </button>
          {isSaving && <AsyncStatus status="loading">Зберігаємо сигнал на сервері…</AsyncStatus>}
          {saveStatus === "success" && (
            <AsyncStatus status="success">Сервер підтвердив збереження сигналу.</AsyncStatus>
          )}
          {saveStatus === "error" && (
            <AsyncStatus status="error" onRetry={() => void saveCurrentSignal()}>
              Не вдалося підтвердити збереження. {saveError}
            </AsyncStatus>
          )}
        </div>
      </section>
    </section>
  );
}
