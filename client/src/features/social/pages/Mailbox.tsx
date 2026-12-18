import useGenericGet from "@/hooks/useGenericGet";
import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";
import useGenericPost from "@/hooks/useGenericPost";
import useGenericDelete from "@/hooks/useGenericDelete";
function Mailbox() {
  const [step, setStep] = useState(2);

  const date = new Date();

  const day = date.toLocaleDateString("en-US", {
    weekday: "long",
  });

  const token = localStorage.getItem("token");
  const decoded = token ? jwtDecode(token) : null;

  const {
    data: frSent,
    loading: frSentLoading,
    error: frSentError,
    getItem: getFRSent,
  } = useGenericGet();
  const {
    data: frReceived,
    loading: frReceivedLoading,
    error: frReceivedError,
    getItem: getFRReceived,
  } = useGenericGet();

  useEffect(() => {
    getFRSent("/friend-requests/sent");
    getFRReceived("/friend-requests/received");
  }, []);

  const { addItem } = useGenericPost();
  const { deleteItem } = useGenericDelete();

  async function acceptRequest(requestId) {
      console.log(requestId);
    await addItem(`/friend-requests/${requestId}/accept`, {});
    getFRReceived("/friend-requests/received");
  }

  async function rejectRequest(requestId) {
    await deleteItem(`/friend-requests/${requestId}`);
    getFRReceived("/friend-requests/received");
  }

  return (
    <div className="p-20 text-center flex flex-col justify-center">

      <section className="flex gap-5 justify-center mb-10">
        <button onClick={() => setStep(1)}>Received</button>
        <button onClick={() => setStep(2)}>Sent</button>
      </section>

      {step == 1 && (
        <section>
          <h1>Received</h1>
          {frReceived &&
            frReceived.map((fr, index) => {
              return (
                <section>
                  <article>
                    <img src={fr.user.avatarUrl} alt="" className="h-14"/>

                    <span>
                      {fr.user.name} {fr.user.lastname}{" "}
                    </span>

                    <button onClick={() => acceptRequest(fr.id)}>Accept</button>

                    <button onClick={() => rejectRequest(fr.id)}>Delete</button>
                  </article>
                </section>
              );
            })}
        </section>
      )}

      {step == 2 && (
        <section>
          <h1>Sent</h1>
          {frSent &&
            frSent.map((fr, index) => {
              return (
                <section>
                  <article>
                    <img src={fr.user.avatarUrl} alt="" className="h-14"/>

                    <span>
                      {fr.user.name} {fr.user.lastname}{" "}
                    </span>

                    <button onClick={() => rejectRequest(fr.id)}>Delete</button>

                  </article>
                </section>
              );
            })}
        </section>
      )}
    </div>
  );
}

export default Mailbox;
