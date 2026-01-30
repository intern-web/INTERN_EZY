import { useState } from "react";

function Advice() {
  const [advice, setAdvice] = useState("Click the button to get advice");

  const getAdvice = async () => {
    try {
      const res = await fetch("https://api.adviceslip.com/advice");
      const data = await res.json();
      setAdvice(data.slip.advice);
    } catch {
      setAdvice("Unable to fetch advice right now");
    }
  };

  return (
    <div className="advice-box">
      <h3>💡 Life Advice</h3>
      <p className="advice-text">"{advice}"</p>
      <button onClick={getAdvice}>Get Advice</button>
    </div>
  );
}

export default Advice;
