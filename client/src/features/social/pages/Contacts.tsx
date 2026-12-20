import { useEffect, useState } from "react";
import useGenericGet from "@/hooks/useGenericGet";
import useGenericPost from "@/hooks/useGenericPost";
import Chat from "@/features/social/components/Chat";

function Contacts() {
  const [selectedContact, setSelectedContact] = useState(null);
  const [chatId, setChatId] = useState(null);

  const {
    data: contacts,
    loading,
    error,
    getItem,
  } = useGenericGet();

  const {
    addItem,
  } = useGenericPost();

  useEffect(() => {
    getItem("/contacts");
  }, []);

  async function openChat(contact) {
    const createdChatId = await addItem(
      `/chat/${contact.id}`,
      {}
    );

    setSelectedContact(contact);
    setChatId(createdChatId);
  }

  if (selectedContact) {
    return (
      <section>
        <button
          onClick={() => {
            setSelectedContact(null);
            setChatId(null);
          }}
        >
          Back to contacts
        </button>

        <Chat
          chatId={chatId}
          contact={selectedContact}
        />
      </section>
    );
  }

  if (loading) {
    return <p>Loading contacts...</p>;
  }

  if (error) {
    return <p>Could not load contacts.</p>;
  }

  return (
    <section>
      <h1>Contacts</h1>

      {contacts && contacts.length === 0 && (
        <p>You do not have contacts yet.</p>
      )}

      {contacts &&
        contacts.map((contact) => (
          <article
            key={contact.id}
            onClick={() => openChat(contact)}
          >
            <img
              src={contact.avatarUrl}
              alt={`${contact.name} avatar`}
              className="h-10"
            />

            <span>
              {contact.name} {contact.lastname}
            </span>
          </article>
        ))}
    </section>
  );
}

export default Contacts;