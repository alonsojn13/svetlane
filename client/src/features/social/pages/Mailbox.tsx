import useGenericGet from "@/hooks/useGenericGet";
import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";

function Mailbox() {
  const [step, setStep] = useState(2);

  const date = new Date();

  const day = date.toLocaleDateString("en-US", {
    weekday: "long",
  });

  const token = localStorage.getItem("token");
  const decoded = token ? jwtDecode(token) : null;

  const userId = decoded?.sub;

  const { data: dataFriendRequests, loading, error, getItem } = useGenericGet();

  useEffect(() => {
    getItem("/friend-requests");
  }, []);

  if (dataFriendRequests) {
    console.log(dataFriendRequests);
    console.log("usuario que envia" + dataFriendRequests[0].userReceiver.id);
  }
  console.log("yo mismo " + userId);

  return (
    <div className="p-20 text-center flex flex-col justify-center">
      <section className="flex gap-5 justify-center mb-10">
        <button onClick={() => setStep(1)}>Received</button>
        <button onClick={() => setStep(2)}>Sent</button>
      </section>

      {/* 
Alonso sent 1 friend request and receive 1 friend request:

Received:
as a receiver will be associated with receiver and we'll show other people in UI. (sender)

Sender:
as a sender will be associated with sender and we'll show other people in UI. (receiver) 

Si es recibidor, muestra lo demas

Si es enviador muestra lo demas, el que lo recibio.

*/}

      {step == 1 && (
        <section>
          <h1>Received</h1>
          {dataFriendRequests &&
            dataFriendRequests.map((fr, index) => {
              return (
                <section>
                  {fr.userSender.id == userId && (
                    <article>
                      <img src={fr.userReceiver.avatarUrl} alt="" />

                      <span>
                        {fr.userReceiver.name} {fr.userReceiver.lastname}{" "}
                      </span>
                    </article>
                  )}
                </section>
              );
            })}
        </section>
      )}
      {step == 2 && (
        <section>
          <h1>Sent</h1>
          {dataFriendRequests &&
            dataFriendRequests.map((fr, index) => {
              return (
                <section>
                  {fr.userReceiver.id !== userId && (
                    <article>
                      <img src={fr.userReceiver.avatarUrl} alt="" />

                      <span>
                        {fr.userReceiver.name} {fr.userReceiver.lastname}{" "}
                      </span>
                    </article>
                  )}
                </section>
              );
            })}
        </section>
      )}
    </div>
  );
}

export default Mailbox;
