import useGenericGet from "@/hooks/useGenericGet";
import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";
import useGenericPost from "@/hooks/useGenericPost";
import useGenericDelete from "@/hooks/useGenericDelete";
function Mailbox() {
  const [step, setStep] = useState(1);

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

  useEffect(() => {
    console.log(frReceived);
  }, [frReceived]);

  const { addItem } = useGenericPost();
  const { deleteItem } = useGenericDelete();

  async function acceptRequest(requestId) {
    await addItem(`/friend-requests/${requestId}/accept`, {});
    getFRReceived("/friend-requests/received");
  }

  async function rejectRequest(requestId) {
    await deleteItem(`/friend-requests/${requestId}`);
    getFRReceived("/friend-requests/received");
  }

  return (
    <div className="p-10 text-center flex flex-col justify-center">
      {/* 
      <section className="flex gap-5 justify-center mb-10">
        <button onClick={() => setStep(1)}>Received</button>
        <button onClick={() => setStep(2)}>Sent</button>
      </section>
      */}
      {step == 1 && (
        <section>
          <section className="flex justify-end pt-2 mb-10 ">
            <button
              onClick={() => setStep(2)}
              className="flex items-center gap-2"
            >
              View Sent{" "}
              <img src="/icons/arrow-right.svg" alt="" className="h-4 w-4" />
            </button>
          </section>
          {frReceived &&
            frReceived.map((fr, index) => {
              return (
                <section>
                  <article>
                    <img src={fr.user.avatarUrl} alt="" className="h-14" />

                    <span>
                      {fr.user.name} {fr.user.lastname}{" "}
                    </span>

                    <button onClick={() => acceptRequest(fr.id)}>Accept</button>

                    <button onClick={() => rejectRequest(fr.id)}>Delete</button>
                  </article>
                </section>
              );
            })}
          {frReceived && frReceived.length === 0 && (
            <section className="flex flex-col items-center gap-10">
              <span className="text-secondary">
                There's no friend requests received
              </span>

              <img
                src="/icons/inbox.svg"
                alt=""
                className="h-20 w-20 opacity-60"
              />
            </section>
          )}
        </section>
      )}

      {step == 2 && (
        <section>
          <section className="flex justify-end pt-2 mb-10 ">
            <button
              onClick={() => setStep(1)}
              className="flex items-center gap-2"
            >
              View Received{" "}
              <img src="/icons/arrow-right.svg" alt="" className="h-4 w-4" />
            </button>
          </section>
          {frSent &&
            frSent.map((fr, index) => {
              return (
                <section>
                  <article>
                    <img src={fr.user.avatarUrl} alt="" className="h-14" />

                    <span>
                      {fr.user.name} {fr.user.lastname}{" "}
                    </span>

                    <button onClick={() => rejectRequest(fr.id)}>Delete</button>
                  </article>
                </section>
              );
            })}
          {frSent && frSent.length === 0 && (
            <section className="flex flex-col items-center gap-10">
              <span className="text-secondary">
                There's no friend requests sent
              </span>

              <img
                src="/icons/inbox.svg"
                alt=""
                className="h-20 w-20 opacity-60"
              />
            </section>
          )}
        </section>
      )}
    </div>
  );
}

export default Mailbox;
