import { MainPortrait } from "./sections/MainPortrait.jsx";
import { Sidebar } from "./sections/Sidebar.jsx";
function App() {
  return (
    <>
      <section className="max-h-screen">
        <div>
          <MainPortrait></MainPortrait>
        </div>
        <div className="min-h-screen">
          <Sidebar></Sidebar>
        </div>
      </section>
    </>
  );
}

export default App;
