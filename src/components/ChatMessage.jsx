const ChatMessage = ({ sender, message }) => {
    return (
        <div className={`chat-message ${sender}`}>

            <div className="message-bubble">

                <p>{message}</p>

            </div>

        </div>
    );
};

export default ChatMessage;