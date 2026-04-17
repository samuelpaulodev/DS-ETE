import '../App.css';

import Header from '../Header';
import Produto from '../Produto';
import { useState } from 'react';
import { Link } from 'react-router-dom';

function App() {
  var usuario = "Samuel";
  const [contador, setContador] = useState(0);
  function increment() {
    setContador(contador + 1);
  }

  return (
    <div className="App">
      <header className="App-header">
        <Header title={usuario} />
        <img src="Octocat.png" className="App-logo" alt="logo" />
        <h1 className="subtitulo">
          Hello World!
        </h1>
        <p>{contador}</p> 
        <p>Clique!</p>
        <input type="button" value="CLIQUE" onClick={increment} />
        <Link to="/cadastro"><button>Cadastro</button></Link>
      </header>
      <div className="App-header">
        <Produto />
      </div>
    </div>

  );
}

export default App;