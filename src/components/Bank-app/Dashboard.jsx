import { useState } from "react";
import { useBank } from "./BankContext";

export default function Dashboard() {
  const { state } = useBank();
  const [showBalance, setShowBalance] = useState(true);

  return (
    <div className="dashboard">
      {/* HEADER */}
      <div className="dash-header">
        <h2>Hi, {state.user?.name}</h2>
        <div className="notify">🔔</div>
      </div>

      {/* WALLET CARD */}
      <div className="wallet-card">
        <p className="wallet-title">Available Balance</p>

        <div className="wallet-balance">
          <h1>₦{showBalance ? state.balance.toFixed(2) : "••••"}</h1>
          <span onClick={() => setShowBalance(!showBalance)}>
            {showBalance ? "🙈" : "👁"}
          </span>
        </div>

        <div className="wallet-actions">
          <button>Add Money</button>
          <button>Transfer</button>
          <button>Withdraw</button>
        </div>
      </div>

      {/* SERVICES */}
      <div className="services">
        <Service icon="📱" label="Airtime" />
        <Service icon="📶" label="Data" />
        <Service icon="⚡" label="Electricity" />
        <Service icon="🎲" label="Betting" />
      </div>

      {/* TRANSACTIONS */}
      <div className="transactions">
        <h3>Transactions</h3>

        {state.transactions.map((tx) => (
          <div className="tx" key={tx.id}>
            <div>
              <p className="tx-title">{tx.title}</p>
              <span>{tx.date}</span>
            </div>

            <div className={`tx-amount ${tx.amount < 0 ? "debit" : "credit"}`}>
              ₦{Math.abs(tx.amount)}
              <small>{tx.status}</small>
            </div>
          </div>
        ))}
      </div>

      {/* BOTTOM NAV */}
      <div className="bottom-nav">
        <Nav icon="🏠" label="Home" active />
        <Nav icon="💳" label="Cards" />
        <Nav icon="📊" label="Finance" />
        <Nav icon="👤" label="Profile" />
      </div>
    </div>
  );
}

function Service({ icon, label }) {
  return (
    <div className="service">
      <div className="icon">{icon}</div>
      <p>{label}</p>
    </div>
  );
}

function Nav({ icon, label, active }) {
  return (
    <div className={`nav-item ${active ? "active" : ""}`}>
      <span>{icon}</span>
      <small>{label}</small>
    </div>
  );
}

// import { useHistory } from "react-router-dom";
// import { useBank } from "./BankContext";
// import Transactions from "./Transactions";

// export default function Dashboard() {
//   const { state } = useBank();
//   const history = useHistory();
//   return (
//     <div className="dashboard">
//       <h3>Hi, {state.user.name}</h3>

//       <div className="balance-card">
//         <p>Available Balance</p>
//         <h1>₦{state.balance.toFixed(2)}</h1>
//         <button onClick={() => history.push("/add-money")}>Add Money</button>
//       </div>

//       <div className="actions">
//         <div onClick={() => history.push("/transfer")}>To Bank</div>
//         <div onClick={() => history.push("/transfer")}>To App</div>
//         <div onClick={() => history.push("/withdraw")}>Withdraw</div>
//       </div>

//       <Transactions />
//     </div>
//   );
// }

// // import { useBank } from "./BankContext";

// // export default function Dashboard() {
// //   const { state } = useBank();

// //   return (
// //     <div className="dashboard">
// //       <h3>Hi, {state.user.name}</h3>

// //       <div className="balance-card">
// //         <p>Available Balance</p>
// //         <h1>₦{state.balance.toFixed(2)}</h1>
// //         <button>Add Money</button>
// //       </div>

// //       <div className="actions">
// //         <div>To App</div>
// //         <div>To Bank</div>
// //         <div>Withdraw</div>
// //       </div>
// //     </div>
// //   );
// // }
