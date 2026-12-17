import useGenericGet from "@/hooks/useGenericGet";
import { useEffect, useState } from "react";

function Mailbox() {
  const [step, setStep] = useState(1);

    const { data: dataFriendRequests, loading, error, getItem } = useGenericGet();

    useEffect(() => {
      getItem("/friend-requests");
    },[dataFriendRequests])

    if(dataFriendRequests){
      console.log(dataFriendRequests)
    }

  return (
    <div>
      <section>
      
      <button onClick={() => setStep(1)}>Received</button>
      <button onClick={() => setStep(2)}>Sent</button>

      </section>

      {step == 1 && (
        <section>
          <h1>Received</h1>

          <article>
            <h2>Alonso Nuñez <img src="" alt="" /></h2>
            <p>Learning <img src="" alt="" /> </p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab, minima.</p>
          </article>

        </section>
      )}
      {step == 2 && (
        <section>
          <h1>Sent</h1>


            <article>
            <img src="" alt="" />
            <h2>Alonso Nuñez <img src="" alt="" /></h2>
            <p>Learning <img src="" alt="" /> </p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab, minima.</p>
          </article>
        </section>
      )}
    </div>
  );
}

export default Mailbox;
