export default function PinInput({ pin, setPin }) {
  function addDigit(d) {
    if (pin.length < 6) setPin(pin + d);
  }

  function remove() {
    setPin(pin.slice(0, -1));
  }

  return (
    <div className="keypad">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => (
        <button key={n} onClick={() => addDigit(n)}>
          {n}
        </button>
      ))}
      <button onClick={remove}>⌫</button>
    </div>
  );
}
