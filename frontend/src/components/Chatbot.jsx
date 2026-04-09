import { useState } from 'react'
import { apiRequest } from '../api/client'

function Chatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hi! I am ClientFlow AI. Ask me about clients, projects, tasks, proposals, or productivity.',
    },
  ])
  const [loading, setLoading] = useState(false)

  async function sendMessage() {
    if (!input.trim()) return

    const userMessage = { sender: 'user', text: input }
    setMessages((prev) => [...prev, userMessage])
    setLoading(true)

    try {
      const data = await apiRequest('/chat', {
        method: 'POST',
        body: JSON.stringify({ message: input }),
      })

      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: data.reply || 'No response received.' },
      ])
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: error.message || 'Something went wrong.' },
      ])
    } finally {
      setInput('')
      setLoading(false)
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      sendMessage()
    }
  }

  return (
    <>
      <button
        className="chat-toggle-btn"
        onClick={() => setOpen((prev) => !prev)}
      >
        Chat
      </button>

      {open && (
        <div className="chat-widget">
          <div className="chat-header">
            <strong>ClientFlow AI</strong>
            <button className="chat-close-btn" onClick={() => setOpen(false)}>
              ×
            </button>
          </div>

          <div className="chat-body">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`chat-message ${msg.sender === 'user' ? 'user-message' : 'bot-message'}`}
              >
                {msg.text}
              </div>
            ))}
            {loading && <div className="chat-message bot-message">Thinking...</div>}
          </div>

          <div className="chat-footer">
            <input
              type="text"
              placeholder="Ask something..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </>
  )
}

export default Chatbot