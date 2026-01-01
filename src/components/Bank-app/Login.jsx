import { useState } from "react";
import { useHistory } from "react-router-dom";
import { useBank } from "./BankContext";
import PinKeypad from "./PinKeypad";

export default function Login() {
  const [pin, setPin] = useState("");
  const { dispatch } = useBank();
  const history = useHistory();

  function handleLogin() {
    if (pin === "123456") {
      dispatch({
        type: "LOGIN",
        payload: { name: "BELIEVE", phone: "813****832" },
      });
      history.push("/dashboard");
    }
  }

  return (
    <div className="login-page">
      <div className="logo">OPay</div>

      <div className="avatar" />

      <h3 className="username">BELIEVE (813****832)</h3>

      <div className="pin-input">
        <input
          value={"•".repeat(pin.length)}
          placeholder="Enter 6-digit Password"
          readOnly
        />
      </div>

      <button
        className={`login-btn ${pin.length === 6 ? "active" : ""}`}
        disabled={pin.length !== 6}
        onClick={handleLogin}
      >
        Login
      </button>

      <p className="forgot">Forgot Password?</p>

      <PinKeypad pin={pin} setPin={setPin} />
    </div>
  );
}

// import { useState } from "react";
// import { useHistory } from "react-router-dom";
// import { useBank } from "./BankContext";
// import PinInput from "./Pinput";

// export default function Login() {
//   const [pin, setPin] = useState("");
//   const { dispatch } = useBank();
//   const history = useHistory();

//   function handleLogin() {
//     if (pin === "123456") {
//       dispatch({
//         type: "LOGIN",
//         payload: { name: "BELIEVE", phone: "813****832" },
//       });
//       history.push("/dashboard");
//     }
//   }

//   return (
//     <div className="login">
//       <h2>BELIEVE</h2>

//       <input value={"•".repeat(pin.length)} readOnly />

//       <button disabled={pin.length !== 6} onClick={handleLogin}>
//         Login
//       </button>

//       <PinInput pin={pin} setPin={setPin} />
//     </div>
//   );
// }

// import { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// import { useBank } from "./BankContext"
// import { useHistory } from "react-router-dom";

// // import PinInput from "./PinInput";
// // import "../styles/auth.css";

// export default function Login() {
//   const [pin, setPin] = useState("");
//   const { dispatch } = useBank();
//   const history = useHistory();

//   function login() {
//     if (pin === "123456") {
//       dispatch({
//         type: "LOGIN",
//         payload: { name: "BELIEVE", phone: "813****832" },
//       });
//       history.push("/dashboard");
//     }
//   }

//   return (
//     <div className="login">
//       <h2>BELIEVE (813****832)</h2>
//       <input
//         type="password"
//         value={"•".repeat(pin.length)}
//         placeholder="Enter 6-digit PIN"
//         readOnly
//       />
//       <button onClick={login} disabled={pin.length !== 6}>
//         Login
//       </button>

//       {/* <PinInput pin={pin} setPin={setPin} /> */}
//     </div>
//   );
// }
