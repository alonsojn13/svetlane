import { useState } from "react";

function Chat() {
  const [step, setStep] = useState(1);

  return (
    <div>
      <section>
        <button onClick={() => setStep(1)}>Contacts</button>
      </section>

      {step == 1 && (
        <section>
          <h1>Contacts</h1>

          <article onClick={() => setStep(2)}>
            <h2>
              Alonso Nuñez <img src="" alt="" />
            </h2>
          </article>
        </section>
      )}

      {step == 2 && (
        <section>
          <header>
            <img src="" alt="" onClick={() => setStep(1)} /> {/* back */}
            <article>
              <img src="" alt="" />
              <h2>
                Alonso Nuñez <img src="" alt="" />
              </h2>
            </article>
          </header>

          <Chat/>          

        </section>
      )}
    </div>
  );
}

export default Chat;
