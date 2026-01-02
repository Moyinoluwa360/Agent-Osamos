import React from 'react'
import styled from 'styled-components'

function MessageBox({message, setMessage, role}) {
  return (
    <Box role={role}>
        {
            role === 'user' ? 
                <div className="message-main">
                    <div className="message-content">
                        {"hdhhdhdhhjhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhddh"}
                    </div>
                    <img src='/user-icon.png'alt="" />
                </div>
            : 
                <div className="message-main">
                    <img src= '/osamos-agent.jpg' alt="" />
                    <div className="message-content">
                        {"hdhhdhdhhjhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhddh"}
                    </div>
                </div>
        }
    </Box>
  )
}

const Box = styled.div`
  width: 95%;
  margin-left: auto;
  margin-right: auto;
  height: fit-content;
  padding: 10px 0 10px 0;
  display: flex;
  .message-main{
    display: flex;
    gap: 10px;
    width: 100%;
    justify-content: ${props => props.role === 'user' ? 'flex-end' : 'flex-start'};
    img{
        height: 40px;
        width: 40px;
        border-radius: 50%;
        @media (max-width: 768px) {
            height: 30px;
            width: 30px;
        }
    }
  }
  .message-content{
    background-color: #4a4a4a;
    color: white;
    padding: 10px;
    width: fit-content;
    max-width: 50%;
    height: fit-content;
    word-wrap: break-word;
    border-radius: 10px;
    
  }
`

export default MessageBox
