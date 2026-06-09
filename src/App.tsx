import { useState } from 'react';
import Message from './components/Message';
import './App.css';

const App = () => {
    const [messages, setMessages] = useState([]);

    const handleSubmit = (event) => {
        event.preventDefault();

        const userName = event.target.username.value.trim();
        const newMessage = event.target.incoming_text.value.trim();

        if (!newMessage) return;

        setMessages([
            ...messages,
            {
                text: newMessage,
                name: userName || 'Anonymous',
                timestamp: new Date(),
            },
        ]);

        event.target.incoming_text.value = '';
    };

    return (
        <>
            <h1>Chatroom</h1>

            <div className="message-list">
                {messages.map(({ text, name, timestamp }, index) => (
                    <Message
                        key={index}
                        text={text}
                        name={name}
                        timestamp={timestamp}
                    />
                ))}
            </div>

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '10px' }}>
                    <label htmlFor="username">
                        Enter your name:
                    </label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        placeholder="Your name"
                    />
                    <button type="submit">
                        Enter
                    </button>
                </div>

                <div>
                    <input
                        type="text"
                        id="incoming_text"
                        name="incoming_text"
                        placeholder="Type your message here"
                    />
                    <button type="submit">
                        Send
                    </button>
                </div>
            </form>
        </>
    );
};

export default App;