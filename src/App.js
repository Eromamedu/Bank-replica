import { BrowserRouter, Route, Switch, Redirect } from "react-router-dom";
import { BankProvider, useBank } from "./components/Bank-app/BankContext";

import Login from "./components/Bank-app/Login";
import Dashboard from "./components/Bank-app/Dashboard";
import AddMoney from "./components/Bank-app/AddMoney";
import Transfer from "./components/Bank-app/Transfer";
import Withdraw from "./components/Bank-app/Withdraw";

import "./App.css";

function ProtectedRoute({ children }) {
  const { state } = useBank();
  return state.user ? children : <Redirect to="/" />;
}

export default function App() {
  return (
    <BankProvider>
      <BrowserRouter>
        <Switch>
          <Route exact path="/" component={Login} />

          <Route path="/dashboard">
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          </Route>

          <Route path="/add-money">
            <ProtectedRoute>
              <AddMoney />
            </ProtectedRoute>
          </Route>

          <Route path="/transfer">
            <ProtectedRoute>
              <Transfer />
            </ProtectedRoute>
          </Route>

          <Route path="/withdraw">
            <ProtectedRoute>
              <Withdraw />
            </ProtectedRoute>
          </Route>

          <Redirect to="/" />
        </Switch>
      </BrowserRouter>
    </BankProvider>
  );
}

// import { BrowserRouter, Route, Switch, Redirect } from "react-router-dom";
// import { BankProvider, useBank } from "./components/Bank-app/BankContext";

// import Login from "./components/Bank-app/Login";
// import Dashboard from "./components/Bank-app/Dashboard";

// function ProtectedRoute({ children }) {
//   const { state } = useBank();
//   return state.user ? children : <Redirect to="/" />;
// }

// export default function App() {
//   return (
//     <BankProvider>
//       <BrowserRouter>
//         <Switch>
//           <Route exact path="/" component={Login} />

//           <Route
//             path="/dashboard"
//             render={() => (
//               <ProtectedRoute>
//                 <Dashboard />
//               </ProtectedRoute>
//             )}
//           />

//           <Redirect to="/" />
//         </Switch>
//       </BrowserRouter>
//     </BankProvider>
//   );
// }

// // import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// // import { BankProvider, useBank } from "./components/Bank-app/BankContext";

// // import Login from "./components/Bank-app/Login";
// // import Dashboard from "./components/Bank-app/Dashboard";

// // import "./App.css";

// // function ProtectedRoute({ children }) {
// //   const { state } = useBank();

// //   if (!state.user) {
// //     return <Navigate to="/" replace />;
// //   }

// //   return children;
// // }

// // export default function App() {
// //   return (
// //     <BankProvider>
// //       <BrowserRouter>
// //         <Routes>
// //           <Route path="/" element={<Login />} />

// //           <Route
// //             path="/dashboard"
// //             element={
// //               <ProtectedRoute>
// //                 <Dashboard />
// //               </ProtectedRoute>
// //             }
// //           />

// //           <Route path="*" element={<Navigate to="/" />} />
// //         </Routes>
// //       </BrowserRouter>
// //     </BankProvider>
// //   );
// // }

// // // import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// // // import { BankProvider, useBank } from "./components/Bank-app/BankContext";

// // // import Login from "./components/Bank-app/Login";
// // // import Dashboard from "./components/Bank-app/Dashboard";

// // // import "./App.css";

// // // /* 🔐 Protect Dashboard */
// // // function ProtectedRoute({ children }) {
// // //   const { state } = useBank();

// // //   if (!state.user) {
// // //     return <Navigate to="/" replace />;
// // //   }

// // //   return children;
// // // }

// // // export default function App() {
// // //   return (
// // //     <BankProvider>
// // //       <BrowserRouter>
// // //         <Routes>
// // //           {/* Login */}
// // //           <Route path="/" element={<Login />} />

// // //           {/* Dashboard (Protected) */}
// // //           <Route
// // //             path="/dashboard"
// // //             element={
// // //               <ProtectedRoute>
// // //                 <Dashboard />
// // //               </ProtectedRoute>
// // //             }
// // //           />

// // //           {/* Fallback */}
// // //           <Route path="*" element={<Navigate to="/" />} />
// // //         </Routes>
// // //       </BrowserRouter>
// // //     </BankProvider>
// // //   );
// // // }
