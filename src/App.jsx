import "./App.css";
import Header from "./components/Header/Header";
import HomePage from "./pages/HomePages/HomePage";
import Footer from "./components/Footer/Footer";

const App = () => {
  return (
    <div className="app-shell">
      <Header />
      <HomePage />
      <Footer />
    </div>
  );
};

export default App;
