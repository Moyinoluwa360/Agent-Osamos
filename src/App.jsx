import { useState } from 'react'
import './App.css'
import styled from 'styled-components'
import ChatBox from './components/chatBoxUi'
import MessageBox from './components/MessageBox'


function App() {
  const [count, setCount] = useState(0)

  return (
    <Main>
      <h1 style={{ color: 'white' }}>Agent Osamos !!!</h1>
      <Content>
        <MessageBox role="user" />
        <MessageBox role="assistant" />
        <MessageBox role="user" />
        <MessageBox role="assistant" />
        <MessageBox role="user" />
        <MessageBox role="assistant" />
        <MessageBox role="user" />
        <MessageBox role="assistant" />
        <MessageBox role="user" />
        <MessageBox role="assistant" />
        <MessageBox role="user" />
        <MessageBox role="assistant" />
        <MessageBox role="user" />
        <MessageBox role="assistant" />
      </Content>
      <ChatBox/>
    </Main>
  )
}

const Main = styled.main`
  height: 100vh;
  height: 100%;
  background-color: black;
  position: relative;
  padding-top: 100px;
  padding-bottom: 100px;
  display: flex;
  h1{
    margin: 0;
    text-align: center;
    font-family: cursive;
    position: fixed;
    width: 100%;
    padding-top: 10px;
    background-color: black;
    top: 0%;
    left: 0%;
    z-index: 100;
    @media (max-width: 768px) {
      font-size: 20px;
    }
  }
  @media (max-width: 768px) {
    padding-top: 60px;
  }
`
const Content = styled.div`
  width: 50%;
  height: fit-content;
  margin: auto;
  margin-top: 0%;
  margin-bottom: 0%;
  display: flex;
  flex-direction: column;
  gap: 10px;
  @media (max-width: 768px) {
    width: 100%;
  }
`

export default App
