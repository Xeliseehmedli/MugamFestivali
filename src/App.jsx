import "./App.css";
import HomePage from "./MugamFestivali/HomePage";
import About from "./MugamFestivali/About";
import Registration from "./MugamFestivali/Registration";
import FutureEvents from "./MugamFestivali/Future-events";
import MugamAlamiHomePage from "./MugamFestivali/MugamAlamiHomePage";


function App() {
  return (
    <main className="">
      <section className="section">
        <HomePage />
      </section>
      <section className="section">
        <About />
      </section>
      <section className="section">
        <Registration />
      </section>
      <section className="section">
        <FutureEvents />
      </section>
      <section className="section">
        <MugamAlamiHomePage />
      </section>
    </main>
  );
}

export default App;
