import React from 'react'
import styled from 'styled-components'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMicrophone, faPlus, faPaperPlane, faStop} from '@fortawesome/free-solid-svg-icons'
import { useState } from 'react'

function ChatBox() {
  const [message, setMessage] = useState("")

  return (
    <BoxContainer>
        <MessagingBox>
          <button className='btnStyle'>
            <FontAwesomeIcon icon={faPlus} />
          </button>
          <input type="text" id='message-box' placeholder='What do you need?' value={message} onChange={(e) => setMessage(e.target.value)}/>
          <button className='btnStyle'>
            <FontAwesomeIcon icon={faMicrophone} />
          </button>
          <button style={{background:"none", border:"none", fontSize:"20px", color:"white", rotate:"45deg"}}>
            <FontAwesomeIcon icon={faPaperPlane} />
          </button>
        </MessagingBox>
    </BoxContainer>
  )
}

const BoxContainer = styled.div`
  width: 100%;
  height: 80px;
  color: #e9e9e9;
  position: fixed;
  bottom: 0;
  background-color: black;
  display: flex;
  justify-content: center;
  align-items: center;
`
const MessagingBox = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 70px;
  width: 45%;
  background-color: #2b2b2b;
  gap: 10px;
  border-radius: 40px;
  .btnStyle{
    border: none;
    background-color: #464646;
    height: 50px;
    width: 50px;
    border-radius: 50%;
    font-size: 20px;
    color: white;
  }
  input{
    width: 70%;
    height : 50px;
    border: none;
    background-color: #2b2b2b;
    color: white;
    outline: none;
    font-size: 20px;
  }
  input::placeholder{
    color: #d9d9d9; 
  }
  @media (max-width: 768px) {
    width: 100%;
    height: 50px;
    gap: 0px;
    justify-content: space-between;
    padding-left: 10px;
    padding-right: 10px;
    margin: 0 2px 0 2px;
    .btnStyle{
    border: none;
    height: 35px;
    width: 35px;
    border-radius: 50%;
    font-size: 15px;
    }
    input{
      width: 60%;
      height : 35px;
      font-size: 15px;
    }
  }
`

export default ChatBox