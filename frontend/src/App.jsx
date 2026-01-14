import { Routes, Route } from "react-router-dom";

// ML Prediction
import Home from "./ml_prediction/Home";
import Predict from "./ml_prediction/Predict";
import Result from "./ml_prediction/Result";


// AI Doctor
import DoctorHome from "./ai_doctor/DoctorHome";

const App = () => {
  return (
    <Routes>
      {/* ML Prediction Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/predict" element={<Predict />} />
      <Route path="/result" element={<Result />} />

      {/* AI Doctor Route */}
      <Route path="/ai-doctor" element={<DoctorHome />} />

      {/* Fallback */}
      <Route path="*" element={<Home />} />
    </Routes>
  );
};

export default App;
