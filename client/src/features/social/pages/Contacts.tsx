import { useEffect } from "react";
import useGenericGet from "@/hooks/useGenericGet";

function Contacts() {
  const {
    data: contacts,
    loading,
    error,
    getItem,
  } = useGenericGet();

  useEffect(() => {
    getItem("/contacts");
  }, []);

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
          <article key={contact.id}>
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