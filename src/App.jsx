import Dock from "./components/dock/Dock";
import Navbar from "./components/nav/Navbar";

const App = () => {
  return (
    <main className="h-screen bg-[url('/mac-wallpaper.jpg')] object-cover bg-center">
      <Navbar />
      <Dock />
    </main>
  );
};

export default App;
