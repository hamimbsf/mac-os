import Dock from "./components/dock/Dock";

const App = () => {
  return (
    <main className="h-screen bg-[url('/mac-wallpaper.jpg')] object-cover bg-center">
      <Dock />
    </main>
  );
};

export default App;
