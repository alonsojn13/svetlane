import { useEffect, useState } from "react";
import useGenericGet from "@/hooks/useGenericGet";
import useGenericPost from "@/hooks/useGenericPost";

function Chat({ chatId, contact }) {
  const [content, setContent] = useState("");

  const {
    data: messages,
    getItem,
  } = useGenericGet();

  const {
    addItem,
  } = useGenericPost();

  useEffect(() => {
    if (chatId) {
      getItem(`/chat/${chatId}`);
    }
  }, [chatId]);

  async function sendMessage(event) {
    event.preventDefault();

    if (!content.trim()) {
      return;
    }

    await addItem(`/chat/${chatId}/messages`, {
      content: content,
    });

    setContent("");

    getItem(`/chat/${chatId}`);
  }

  return (
    <section>
      <h2>
        Chat with {contact.name} {contact.lastname}
      </h2>

      <section>
        {messages &&
          messages.map((message) => (
            <p key={message.id}>
              <strong>{message.senderId}:</strong>{" "}
              {message.content}
            </p>
          ))}
      </section>

      <form onSubmit={sendMessage}>
        <input
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Write a message"
        />

        <button type="submit">
          Send
        </button>
      </form>
    </section>
  );
}

export default Chat;