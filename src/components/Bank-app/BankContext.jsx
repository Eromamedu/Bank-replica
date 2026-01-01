import { createContext, useContext, useReducer, useEffect } from "react";

const BankContext = createContext();

const initialState = {
  user: null,
  balance: 140.57,
  transactions: [
    {
      id: 1,
      title: "Third-Party Merchant Order",
      amount: -100,
      date: "Dec 25th, 15:57",
      status: "Successful",
    },
    {
      id: 2,
      title: "Electricity",
      amount: -1000,
      date: "Dec 25th, 15:01",
      status: "Successful",
    },
  ],
};

function reducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return { ...state, user: action.payload };

    case "LOGOUT":
      return initialState;

    case "DEBIT":
      return {
        ...state,
        balance: state.balance - action.payload.amount,
        transactions: [action.payload.tx, ...state.transactions],
      };

    default:
      return state;
  }
}

export function BankProvider({ children }) {
  const [state, dispatch] = useReducer(
    reducer,
    JSON.parse(localStorage.getItem("bank")) || initialState
  );

  useEffect(() => {
    localStorage.setItem("bank", JSON.stringify(state));
  }, [state]);

  return (
    <BankContext.Provider value={{ state, dispatch }}>
      {children}
    </BankContext.Provider>
  );
}

export const useBank = () => useContext(BankContext);

// import { createContext, useContext, useReducer, useEffect } from "react";

// const BankContext = createContext();

// const initialState = {
//   user: null,
//   balance: 140.57,
//   transactions: [],
// };

// function reducer(state, action) {
//   switch (action.type) {
//     case "LOGIN":
//       return { ...state, user: action.payload };

//     case "LOGOUT":
//       return initialState;

//     case "CREDIT":
//       return {
//         ...state,
//         balance: state.balance + action.amount,
//         transactions: [
//           {
//             type: "Credit",
//             amount: action.amount,
//             date: new Date().toLocaleString(),
//           },
//           ...state.transactions,
//         ],
//       };

//     case "DEBIT":
//       return {
//         ...state,
//         balance: state.balance - action.amount,
//         transactions: [
//           {
//             type: "Debit",
//             amount: action.amount,
//             date: new Date().toLocaleString(),
//           },
//           ...state.transactions,
//         ],
//       };

//     default:
//       return state;
//   }
// }

// export function BankProvider({ children }) {
//   const [state, dispatch] = useReducer(
//     reducer,
//     JSON.parse(localStorage.getItem("bank")) || initialState
//   );

//   useEffect(() => {
//     localStorage.setItem("bank", JSON.stringify(state));
//   }, [state]);

//   return (
//     <BankContext.Provider value={{ state, dispatch }}>
//       {children}
//     </BankContext.Provider>
//   );
// }

// export const useBank = () => useContext(BankContext);

// import { createContext, useContext, useReducer, useEffect } from "react";

// const BankContext = createContext();

// const initialState = {
//   user: null,
//   balance: 140.57,
//   transactions: [],
// };

// function reducer(state, action) {
//   switch (action.type) {
//     case "LOGIN":
//       return { ...state, user: action.payload };

//     case "LOGOUT":
//       return initialState;

//     case "DEBIT":
//       return {
//         ...state,
//         balance: state.balance - action.payload.amount,
//         transactions: [action.payload.tx, ...state.transactions],
//       };

//     default:
//       return state;
//   }
// }

// export function BankProvider({ children }) {
//   const [state, dispatch] = useReducer(
//     reducer,
//     JSON.parse(localStorage.getItem("bank")) || initialState
//   );

//   useEffect(() => {
//     localStorage.setItem("bank", JSON.stringify(state));
//   }, [state]);

//   return (
//     <BankContext.Provider value={{ state, dispatch }}>
//       {children}
//     </BankContext.Provider>
//   );
// }

// export const useBank = () => useContext(BankContext);
