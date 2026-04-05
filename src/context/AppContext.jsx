// import { createContext, useState, useEffect } from "react";
// import { initialTransactions } from "../data/mockData";

// export const AppContext = createContext();

// export const AppProvider = ({ children }) => {
//   const [transactions, setTransactions] = useState(() => {
//     const saved = localStorage.getItem("transactions");
//     return saved ? JSON.parse(saved) : initialTransactions;
//   });

//   const [role, setRole] = useState("viewer");
//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState("all");
//   const [categoryFilter, setCategoryFilter] = useState("all");
//   const [sortBy, setSortBy] = useState("date");

//   // DARK MODE STATE (FIXED)
//   const [darkMode, setDarkMode] = useState(() => {
//   const savedRole = localStorage.getItem("role") || "viewer";
//   return localStorage.getItem(`darkMode-${savedRole}`) === "true";
// });

//   // APPLY DARK MODE (ONLY ONE EFFECT)
//   useEffect(() => {
//     localStorage.setItem("darkMode", darkMode);

//     if (darkMode) {
//       document.documentElement.classList.add("dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//     }
//   }, [darkMode]);

//   // SAVE TRANSACTIONS
//   useEffect(() => {
//     localStorage.setItem("transactions", JSON.stringify(transactions));
//   }, [transactions]);

//   const addTransaction = (tx) => {
//     setTransactions([...transactions, { ...tx, id: Date.now() }]);
//   };

//   const deleteTransaction = (id) => {
//     setTransactions(transactions.filter((t) => t.id !== id));
//   };

//   return (
//     <AppContext.Provider
//       value={{
//         transactions,
//         addTransaction,
//         deleteTransaction,
//         role,
//         setRole,
//         search,
//         setSearch,
//         filter,
//         setFilter,
//         sortBy,
//         setSortBy,
//         darkMode,
//         setDarkMode,
//         categoryFilter,
//         setCategoryFilter,
//       }}
//     >
//       {children}
//     </AppContext.Provider>
//   );
// };


import { createContext, useState, useEffect } from "react";
import { initialTransactions } from "../data/mockData";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // TRANSACTIONS
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  //  ROLE (persisted)
  const [role, setRole] = useState(() => {
    return localStorage.getItem("role") || "viewer";
  });

  //  FILTER STATES
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");

  //  DERIVED DARK MODE (NO STATE)
  const darkMode =
    localStorage.getItem(`darkMode-${role}`) === "true";

  //  SETTER FUNCTION (CUSTOM)
  const setDarkMode = (value) => {
    localStorage.setItem(`darkMode-${role}`, value);

    if (value) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  //  APPLY THEME WHEN ROLE CHANGES
  useEffect(() => {
    localStorage.setItem("role", role);

    const savedTheme =
      localStorage.getItem(`darkMode-${role}`) === "true";

    if (savedTheme) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [role]);

  //  SAVE TRANSACTIONS
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  //  FUNCTIONS
  const addTransaction = (tx) => {
    setTransactions([...transactions, { ...tx, id: Date.now() }]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };
  const editTransaction = (updatedTx) => {
  setTransactions(
    transactions.map((t) =>
      t.id === updatedTx.id ? updatedTx : t
    )
  );
};

  return (
    <AppContext.Provider
      value={{
        transactions,
        addTransaction,
        deleteTransaction,
        editTransaction,
        role,
        setRole,
        search,
        setSearch,
        filter,
        setFilter,
        sortBy,
        setSortBy,
        darkMode,
        setDarkMode,
        categoryFilter,
        setCategoryFilter,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};