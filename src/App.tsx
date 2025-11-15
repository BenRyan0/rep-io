import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Main from "./layout/Main";
import Classification from "./pages/Classification";
import Homepage from "./pages/Homepage";

function App() {
  useEffect(() => {
    document.documentElement.classList.add("dark");

    // cleanup on unmount (removes dark mode)
    return () => {
      document.documentElement.classList.remove("dark");
    };
  }, []);
  return (
    <Routes>
      {/* <Route path="/" element={<Homepage />} /> */}
      <Route element={<Main />}>
        <Route path="/" element={<Homepage />} />
        <Route path="/classification" element={<Classification />} />
      </Route>
    </Routes>
  );
}

export default App;
