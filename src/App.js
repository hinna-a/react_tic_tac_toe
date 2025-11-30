import Game from './components/Game';
import './App.css'; // Mantenha a importação de estilos se quiser usar App.css

function App() {
  return (
    // Remova o className="App" padrão se estiver usando estilos globais no body
    <div className="App"> 
      <Game />
    </div>
  );
}

export default App;