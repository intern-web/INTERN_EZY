import Weather from "./components/Weather";
import Advice from "./components/Advice";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1 className="app-title">🌍 Weather & Life Advice</h1>
      <Weather />
      <Advice />
    </div>
  );
}

export default App;
