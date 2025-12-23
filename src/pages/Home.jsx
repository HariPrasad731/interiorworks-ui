import Journey from "../components/Journey";
import BeforeAfter from "../components/BeforeAfter";
import Materials from "../components/Materials";
import CostEstimator from "../components/CostEstimator";

export default function Home() {
  return (
    <main>
      {/* ===============================
          INTERIOR DESIGN JOURNEY
      =============================== */}
      <Journey />

      {/* ===============================
          BEFORE / AFTER COMPARISON
      =============================== */}
      <BeforeAfter />

      {/* ===============================
          MATERIALS SECTION
      =============================== */}
      <Materials />

      {/* ===============================
          COST ESTIMATION
      =============================== */}
      <CostEstimator />
    </main>
  );
}
