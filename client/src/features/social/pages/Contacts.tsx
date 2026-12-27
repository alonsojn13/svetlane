import { useEffect, useState } from "react";
import useGenericGet from "@/hooks/useGenericGet";
import useGenericPost from "@/hooks/useGenericPost";
import Chat from "@/features/social/components/Chat";
import Menu from "@/components/layout/CompleteMenu";

function Contacts() {
  const [selectedContact, setSelectedContact] = useState(null);
  const [chatId, setChatId] = useState(null);

  const { data: contacts, loading, error, getItem } = useGenericGet();

  const { addItem } = useGenericPost();

  useEffect(() => {
    getItem("/contacts");
  }, []);

  async function openChat(contact) {
    const createdChatId = await addItem(`/chat/${contact.id}`, {});

    setSelectedContact(contact);
    setChatId(createdChatId);
  }

  if (selectedContact) {
    return <Chat chatId={chatId} contact={selectedContact} />;
  }

  if (loading) {
    return <p>Loading contacts...</p>;
  }

  if (error) {
    return <p>Could not load contacts.</p>;
  }

  // Imagine you have 7 candies and share them between 3 friends. Each one gets 2, and 1 candy is left. So: 7 % 3 = 1

  // With % 3, result will be always 0, 1, 2, we make groups of 3

  /*
  0 % 4 = 0
  1 % 4 = 1
  2 % 4 = 2
  3 % 4 = 3
  4 % 4 = 0

  Divide by 4 and keep only the whole number (ignore the decimals).
Multiply that whole number by 4.
Subtract the result from your original number

  0 / 4 = 0
  0 x 4 = 0
  0 - 0 = 0

  1 / 4 = 0,25 (whole number = 0)
  0 x 4 = 0
  1 - 0 = 1 (subtract the result from your original number = modulo)



  */

  function getSize(index) {
    const position = index % 4; // always 0, 1, 2 or 3, we use 4 becuse we want to cut it in group of 4, L s s L... = 0  1  2  3 | 0  1  2  3 |

    if (position === 0 || position === 3) {
      return "large";
    }
    return "short";
  }

  /* PUT HOUR CUT IT + ICON SOLO OF 4 CLIMATES (SUN,RAINY,STORM,SNOW), ask to user their country + state friendly*/

  function showCard(contact, index) {
    return (
      <article
        key={contact.id}
        className={"card w-full " + getSize(index)}
        onClick={() => openChat(contact)}
      >
        <img
          src={contact.photoUrl || "/posts_img/1.jpg"}
          alt={contact.name}
          className="w-full h-full object-cover opacity-60"
        />

        <section className="absolute w-full top-3 left-3 text-white/60">
          <span>14:12</span>
        </section>

        <section className="absolute bottom-3 w-full text-white text-center">
          <span className="text-sm">
            {contact.name} {contact.lastname}
          </span>
          <p className="text-[10px] opacity-70">
            Lorem ipsum dolor sit amet...
          </p>
        </section>
      </article>
    );
  }

  return (
    <section>

      {contacts && contacts.length === 0 && (
        <p>You do not have contacts yet.</p>
      )}

      {/* */}
      <div className="flex gap-0.5">
        {/* left*/}
        <div className="column">
          {contacts?.map(
            (contact, index) => index % 2 === 0 && showCard(contact, index),
          )}
        </div>

        {/* right */}

        <div className="column">
          {contacts?.map(
            (contact, index) => index % 2 === 1 && showCard(contact, index),
          )}
        </div>
      </div>
    </section>
  );
}

export default Contacts;
