import { Toaster } from "./components/ui/sonner";
import { LandingPage } from "./pages/LandingPage";

function App() {
  return (
    <>
      <LandingPage />
      <Toaster position="top-right" />
    </>
  );
}

export default App;
