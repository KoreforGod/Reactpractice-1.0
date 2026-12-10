import { MainPortrait } from "./sections/MainPortrait";
import { Sidebar } from "./sections/Sidebar";
function App() {
  return (
    <>
      <section className="max-w-screen overflow-hidden">
        <div className="sm:h-1/2">
          <MainPortrait></MainPortrait>
        </div>
        <div>
          <Sidebar></Sidebar>
        </div>
      </section>
    </>
  );
}

export default App;
