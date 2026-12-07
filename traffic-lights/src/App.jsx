import { BrowserRouter, Routes, Route } from "react-router";
import AuthProvider from "./auth/AuthProvider";
import RequireAuth from "./auth/RequireAuth";
import TrafficLightsProvider from "./context/TrafficLightsProvider";
import AppLayout from "./components/AppLayout";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import ControlPage from "./pages/ControlPage";
import TrafficLightPage from "./pages/TrafficLightPage";
import F1TrafficLightPage from "./pages/F1TrafficLightPage";
import StatsPage from "./pages/StatsPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AuthProvider>
        <TrafficLightsProvider>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/traffic-light" element={<TrafficLightPage />} />
              <Route path="/stats" element={<StatsPage />} />
              <Route element={<RequireAuth />}>
                <Route path="/control" element={<ControlPage />} />
                <Route path="/f1-traffic-light" element={<F1TrafficLightPage />} />
              </Route>
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </TrafficLightsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
