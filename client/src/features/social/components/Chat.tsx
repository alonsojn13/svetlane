import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import useGenericGet from "@/hooks/useGenericGet";
import useGenericPost from "@/hooks/useGenericPost";
import Menu from "@/components/layout/Menu";

function Chat({ chatId, contact }) {
  const [content, setContent] = useState("");

  const { data: messages, getItem: getMessages } = useGenericGet();

  const { data: myUser, getItem: getMyUser } = useGenericGet();

  const { addItem } = useGenericPost();

  const token = localStorage.getItem("token");
  const decoded = token ? jwtDecode(token) : null;

  useEffect(() => {
    if (chatId) {
      getMessages(`/chat/${chatId}`);
    }
  }, [chatId]);

  useEffect(() => {
    if (decoded?.sub) {
      getMyUser(`/users/${decoded.sub}`);
    }
  }, []);

  async function sendMessage(event) {
    event.preventDefault();

    if (!content.trim()) {
      return;
    }

    await addItem(`/chat/${chatId}/messages`, {
      content: content,
    });

    setContent("");

    getMessages(`/chat/${chatId}`);
  }

  function getSenderName(message) {
    if (String(message.senderId) === String(decoded?.sub)) {
      return "You";
    }

    return `${contact.name} ${contact.lastname}`;
  }

  function isMyMessage(message) {
    return String(message.senderId) === String(decoded?.sub);
  }

  function dateToHourAndMinutes(date) {
    const hour = new Date(date);

    let minutes = hour.getMinutes();

    return hour.getHours() + ":" + minutes;
  }

  return (
    <section>
      <div className="absolute z-20 invert opacity-40 w-full">
        <Menu />
      </div>

      <section className="pt-10 mx-2 mb-4">
        {messages &&
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex flex-col ${isMyMessage(message) ? "items-end text-end" : "items-start text-start"} `}
            >
              <span className={`text-sm mb-1`}> {getSenderName(message)}</span>
              <p
                className={` ${isMyMessage(message) ? "bg-black/80" : "bg-black/40"}   text-white p-2 flex flex-col`}
              >
                <span>{message.content}</span>
                <span className="text-[10px] text-white/60">
                  {" "}
                  {dateToHourAndMinutes(message.createdAt)}{" "}
                </span>
              </p>
            </div>
          ))}
      </section>
      <form onSubmit={sendMessage} className="bg-black/60 flex items-center gap-2 p-2 px-4 text-white">
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Write a message"
          className="flex-1 field-sizing-content max-h-32 overflow-y-auto"
        />

        <button type="submit"><img src="/icons/paper-plane.svg" alt="" className="h-6 w-6 invert" /> </button>
      </form>
    </section>
  );
}

export default Chat;
