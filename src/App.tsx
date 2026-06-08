import {useState} from 'react';

const Message = ({text}) => {
    return<>
    <p>
        {text}
    </p>
        
    </>;
}

const App = () => {
        //
        //business logic
        //
        /*
        const messages = [
                "Argentina",
                "Bolivia",
                "Chile"


        ];
        */
    const [messages, setMessages] = useState([])  
  return <>
    <h1>
        Chatroom 
    </h1>
    {
        messages.map(
            (text) => <Message text={text} /> //Rendering message component for each message in the array
        )    
    }
    <input />
    <button>
        send
    </button>


  </>;
}

export default App