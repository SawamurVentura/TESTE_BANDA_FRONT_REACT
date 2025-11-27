import React, {useState, useEffect} from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import {Modal, ModalBody, ModalFooter, ModalHeader} from 'reactstrap';
import logoCadastro from './assets/banda.png';

function App() {
  const baseUrlSel = "https://localhost:7192/BandasAll";
  const baseUrlInsUpDel = "https://localhost:7192/Bandas";

  const [data, setData] = useState([]);
  const [modalIncluir, setModalIncluir]=useState(false);
  const [modalEditar, setModalEditar]=useState(false);
  const [modalExcluir, setModalExcluir]=useState(false);

  const [bandaSelecionado, setBandaSelecionado]=useState({
    id: '',
    nome_banda: '',
    ano_criacao: ''
  })

  const selecionarBanda = (banda, opcao) =>{
    setBandaSelecionado(banda);
    (opcao === "Ed") ?
      abrirFecharModalEditar(): abrirFecharModalExcluir();
  }

  const abrirFecharModalIncluir=()=>{
    setModalIncluir(!modalIncluir);
  }

  const abrirFecharModalEditar=()=>{
    setModalEditar(!modalEditar);
  }

  const abrirFecharModalExcluir=()=>{
    setModalExcluir(!modalExcluir);
  }

  const handleChange = e=>{
    const {name,value} = e.target;
    setBandaSelecionado({
...bandaSelecionado,[name]:value
    });
    console.log(bandaSelecionado);

  }

  const pedidoGet = async()=>{
    await axios.get(baseUrlSel)
    .then(response => {
      setData(response.data);
    }).catch(error=>{
      console.log(error);
    })
  }

  const pedidoPost=async()=>{
    delete bandaSelecionado.id;
    bandaSelecionado.ano_criacao=parseInt(bandaSelecionado.ano_criacao);
    await axios.post(baseUrlInsUpDel,bandaSelecionado)
    .then(response=>{
      setData(data.concat(response.data));
      abrirFecharModalIncluir();
    }).catch(error=>{
      console.log(error);
    })
  }

  const pedidoPut=async()=>{
    bandaSelecionado.ano_criacao=parseInt(bandaSelecionado.ano_criacao);
    await axios.put(baseUrlInsUpDel, bandaSelecionado)
    .then(response=>{
      var resposta=response.data;
      var dadosAuxiliar=data;
      dadosAuxiliar.map(banda=>{
        if(banda.id===bandaSelecionado.id){
          banda.nome_banda=resposta.nome_banda;
          banda.ano_criacao=resposta.ano_criacao;
        }
      });
      abrirFecharModalEditar();
    }).catch(error=>{
      console.log(error);
    })
  }

  const pedidoDelete=async()=>{
    await axios.delete(baseUrlInsUpDel+"/"+bandaSelecionado.id)
    .then(response=>{
      setData(data.filter(banda=>banda.id !== response.data));
      abrirFecharModalExcluir();
    }).catch(error=>{
      console.log(error);
    })
  }

  useEffect(()=>{
    pedidoGet();
  })

  return (
    <div className="banda-container">
      <br/>
      <h3>Cadastro de Bandas</h3>
      <header>
      <img src={logoCadastro} alt='Cadastro'/>
      <button className='btn btn-success' onClick={()=>abrirFecharModalIncluir()}>Incluir Nova Banda</button>
      </header>
      <table className='table table-bordered'>
        <thead>
          <tr>
            <th>Id</th>
            <th>Nome</th>
            <th>Ano Criacao</th>
            <th>Data Inclusão</th>
            <th>Data Update</th>
            <th>Operação</th>
          </tr>
        </thead>
        <tbody>
          {data.map(banda=>(
            <tr key={banda.id}>
              <td>{banda.id}</td>
              <td>{banda.nome_banda}</td>
              <td>{banda.ano_criacao}</td>
              <td>{banda.dt_inc}</td>
              <td>{banda.dt_up}</td>
              <td>
                <button className="btn btn-primary" onClick={()=>selecionarBanda(banda, "Ed")}>Editar</button> {" "}
                <button className="btn btn-danger" onClick={()=>selecionarBanda(banda, "Ex")}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal isOpen={modalIncluir}>
        <ModalHeader>Incluir Bandas</ModalHeader>
        <ModalBody>
          <div className='form-group'>
            <label>Nome:</label>
            <br/>
            <input type="text" className='form-control' name="nome_banda" onChange={handleChange} />
            <label>Ano Criação:</label>
            <br/>
            <input type="text" className='form-control' name="ano_criacao" onChange={handleChange} />
          </div>
        </ModalBody>
        <ModalFooter>
          <button className='btn btn-primary' onClick={()=>pedidoPost()}>Incluir</button> {" "}
          <button className='btn btn-danger' onClick={()=>abrirFecharModalIncluir()}>Cancelar</button>
        </ModalFooter>
      </Modal>
      <Modal isOpen={modalEditar}>
        <ModalHeader>Editar Banda</ModalHeader>
        <ModalBody>
          <div className='form-group'>
            <label>ID: {bandaSelecionado && bandaSelecionado.id}</label>
            {/*<input type="text" className='form-control' readOnly value={bandaSelecionado && bandaSelecionado.id} />*/}
            <br/>
            <label>Nome:</label>
            <br/>
            <input type="text" className='form-control' name="nome_banda" onChange={handleChange} 
                   value={bandaSelecionado && bandaSelecionado.nome_banda}/>
            <label>Ano Criação:</label>
            <br/>
            <input type="text" className='form-control' name="ano_criacao" onChange={handleChange}
                   value={bandaSelecionado && bandaSelecionado.ano_criacao}/>
          </div>
        </ModalBody>
          <ModalFooter>
            <button className='btn btn-primary' onClick={()=>pedidoPut()}>Editar</button> {" "}
            <button className='btn btn-danger' onClick={()=>abrirFecharModalEditar()}>Cancelar</button>
          </ModalFooter>
      </Modal>
      <Modal isOpen={modalExcluir}>
        <ModalHeader>Excluir Banda</ModalHeader>
        <ModalBody>
          Confirma a EXCLUSÃO desta banda: {bandaSelecionado && bandaSelecionado.nome_banda}?
        </ModalBody>
          <ModalFooter>
            <button className='btn btn-danger' onClick={()=>pedidoDelete()}>Sim</button> {" "}
            <button className='btn btn-secondary' onClick={()=>abrirFecharModalExcluir()}>Não</button>
          </ModalFooter>
      </Modal>
    </div>
  );
}

export default App;
