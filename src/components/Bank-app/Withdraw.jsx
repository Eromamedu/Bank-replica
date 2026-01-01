import { useState } from "react";
import { useHistory } from "react-router-dom";
import { useBank } from "./BankContext";

export default function Transfer() {
  const [amount, setAmount] = useState("");
  const { dispatch } = useBank();
  const history = useHistory();

  function send() {
    dispatch({ type: "DEBIT", amount: Number(amount) });
    history.push("/dashboard");
  }

  return (
    <div className="form">
      <h3>Transfer</h3>
      <input placeholder="Amount" onChange={(e) => setAmount(e.target.value)} />
      <button onClick={send}>Send</button>
    </div>
  );
}
