
import Header from '../Header';
import { useEffect, useState } from 'react';
import axios from 'axios';

function Form() {

  const [campos, setCampos] = useState({
    txtNome: '',
    txtIdade: 0,
    cmbUF: '0'
  });
  function handleInputChange(event) {
    campos[event.target.name] = event.target.value;
    setCampos(campos);
  }

  function handleFormSubmit(event) {
    event.preventDefault();
    console.log(campos);
    axios.post('http://127.0.0.1:3000/cadastro', campos).then(response => {
      alert(response.data.dados.length + ' Cadastrados! ');
    })
  }

  const [estados, setEstados] = useState([]);

  useEffect(() => {
    axios.get('https://servicodados.ibge.gov.br/api/v1/localidades/estados')
      .then(response => {
        setEstados(response.data);
      })
  }, []);
  return (
    <div>
      <form onSubmit={handleFormSubmit}>
        <Header title="React Form" />
        <fieldset>
          <legend>
            <h2>Dados de Cadastro</h2>
          </legend>
          <div>
            <label>Nome:
              <input type="text" name="txtNome" id="txtNome" onChange={handleInputChange} />
            </label>
          </div>
          <div>
            <label>Idade:
              <input type="number" name="txtIdade" id="txtIdade" onChange={handleInputChange} />
            </label>
          </div>
          <div>
            <label>UF:
              <select name="cmbUF" id="cmbUF" onChange={handleInputChange}>
                <option value="0">Selecione uma opção</option>
                {estados.map(estado => (<option key={estado.nome} value={estado.nome}>{estado.nome}</option>
                ))}
              </select>
            </label>
          </div>
          <input type="submit" value="Enviar" />
        </fieldset>
      </form>
    </div>

  )

}

export default Form;