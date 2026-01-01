export default function PinKeypad({ pin, setPin }) {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"];

  function handleClick(val) {
    if (val === "⌫") {
      setPin(pin.slice(0, -1));
    } else if (val !== "" && pin.length < 6) {
      setPin(pin + val);
    }
  }

  return (
    <div className="keypad-wrapper">
      <p className="secure">✔ OPay Secure Numeric Keypad</p>

      <div className="keypad">
        {numbers.map((n, i) => (
          <button key={i} onClick={() => handleClick(n)}>
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
