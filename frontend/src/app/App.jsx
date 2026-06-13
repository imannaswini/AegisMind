import { AnimatePresence } from "framer-motion";
import AuroraBackground from "../components/layout/AuroraBackground";
import AppRouter from "../routes/AppRouter";

export default function App() {
  return (
    <div className="min-h-screen bg-abyss text-white">
      <AuroraBackground />
      <AnimatePresence mode="wait">
        <AppRouter />
      </AnimatePresence>
    </div>
  );
}
