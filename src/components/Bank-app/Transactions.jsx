import { useBank } from "./BankContext";

export default function Transactions() {
  const { state } = useBank();

  return (
    <div className="transactions">
      <h4>Transactions</h4>

      {state.transactions.map((tx, i) => (
        <div key={i} className="tx">
          <span>{tx.type}</span>
          <span>₦{tx.amount}</span>
          <small>{tx.date}</small>
        </div>
      ))}
    </div>
  );
}
