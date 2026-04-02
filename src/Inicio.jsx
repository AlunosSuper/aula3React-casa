import { Titulo } from "./componentes/Titulo"
import { Campo } from "./componentes/Campo"
import { Conteudo } from "./componentes/Conteudo"
import { Entrada } from "./componentes/Entrada"
import { useState } from "react"
import styled from "styled-components"


export function Inicio() {
  const [lista, definirLista] = useState([])

    // Função chamada quando o form é enviado
  function Adicionar(evento) {
    const valor = evento.target.conteudo.value
    definirLista([...lista, valor]) // Adiciona o novo valor à lista
    // Desafio Médio 1: Limpar o Input após adicionar
    evento.target.reset() // Limpa o campo de entrada
    evento.preventDefault() // não recarrega a página!
  }

  //Desafio Difícil: Remover Tarefas
  function Remover(itemRemover) {
    const novaLista = lista.filter(item => item !== itemRemover) // Cria uma nova lista sem o item a remover
    definirLista(novaLista)
  }

  const ItemLista = styled.div`
  display: flex;
  align-items: center;
  gap: 10px; // Espaço entre o texto e o botão
  margin-bottom: 10px;
  width: 100%;
`;
  return (
    <>
      <Titulo nome="Velejando com o React" />
      //Desafio Médio 2: Contador de Tarefas
      <p>Você tem {lista.length} tarefas hoje!</p>


      <Campo id="1">
        <form onSubmit={Adicionar}>
          <Entrada />
        </form>
      </Campo>

      <Campo id="2">
        {
    lista.map(function(item) {
      return (
        <ItemLista key={item}>
          {/* O Texto da tarefa */}
          <div style={{ flex: 1 }}> 
            <Conteudo texto={item} />
          </div>

          {/* O Botão de Excluir estilizado */}
          <button 
            onClick={() => Remover(item)}
            style={{
              background: '#b4b3b76d',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              padding: '10px',
              cursor: 'pointer',
              height: 'fit-content'
            }}
          >
            ❌
          </button>
        </ItemLista>
      )
    })
  }
      </Campo>
      


    </>
  )
}