import { useState } from "react";
import { useHistory } from "react-router-dom";
import { useBank } from "./BankContext";

export default function AddMoney() {
  const [amount, setAmount] = useState("");
  const { dispatch } = useBank();
  const history = useHistory();

  function add() {
    dispatch({ type: "CREDIT", amount: Number(amount) });
    history.push("/dashboard");
  }

  return (
    <div className="form">
      <h3>Add Money</h3>
      <input placeholder="Amount" onChange={(e) => setAmount(e.target.value)} />
      <button onClick={add}>Confirm</button>
    </div>
  );
}
