// // AuthContext.jsx
// import React, { createContext, useContext, useState, useEffect } from "react";
// import InMemoryDB from "./InMemoryDB";
// import  LocalDatabase  from "./LocalDatabase";

// const AuthContext = createContext();

// export function useAuth() {
//   return useContext(AuthContext);
// }

// export default function AuthProvider({ children }) {
//   const [currentUser, setCurrentUser] = useState(null);

//   // Load data from localStorage into memory once at startup
//   useEffect(() => {
//     LocalDatabase.load();
//   }, []);

//   const signup = (email, password, role = "user") => {
//     // Always refresh memory before signup
//     LocalDatabase.load();

//     const exists = InMemoryDB.getUserByEmail(email);
//     if (exists) {
//       throw new Error("User already exists");
//     }

//     const newUser = InMemoryDB.createUser(email, password, role);
//     setCurrentUser(newUser);
//     LocalDatabase.save();
//     return newUser;
//   };

//   const login = (email, password) => {
//     // Always refresh memory before login
//     LocalDatabase.load();

//     const user = InMemoryDB.users.find(
//       (u) => u.email === email && u.password === password
//     );

//     if (!user) throw new Error("Invalid email or password");

//     setCurrentUser(user);
//     return user;
//   };

//   const logout = () => {
//     setCurrentUser(null);
//   };

//   const createBlog = (title, content) => {
//     if (!currentUser) throw new Error("Not logged in");
//     const blog = InMemoryDB.addBlog(title, content, currentUser.id);
//     LocalDatabase.save();
//     return blog;
//   };

//   const editBlog = (id, title, content) => {
//     if (!currentUser) throw new Error("Not logged in");
//     const blog = InMemoryDB.editBlog(id, title, content, currentUser.uid);
//     LocalDatabase.save();
//     return blog;
//   };

//   const deleteBlog = (id) => {
//     if (!currentUser) throw new Error("Not logged in");
//     const isAdmin = currentUser.role === "admin";
//     const result = InMemoryDB.deleteBlog(id, currentUser.uid, isAdmin);
//     LocalDatabase.save();
//     return result;
//   };

//   const listBlogs = () => {
//     return InMemoryDB.listBlogs();
//   };

//   const value = {
//     currentUser,
//     signup,
//     login,
//     logout,
//     createBlog,
//     editBlog,
//     deleteBlog,
//     listBlogs,
//   };

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// }

import React, { createContext, useContext, useState, useEffect } from "react";
import InMemoryDB from "./InMemoryDB";
import LocalDatabase from "./LocalDatabase";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export default function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true); // Add loading state

  // Load data from localStorage into memory once at startup
  useEffect(() => {
    LocalDatabase.load();

    // Restore currentUser from localStorage if it exists
    const savedUser = localStorage.getItem("currentUser");
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    setLoading(false); // Set loading to false after attempting to load user
  }, []);

  const signup = (email, password, role = "user") => {
    LocalDatabase.load();

    const exists = InMemoryDB.getUserByEmail(email);
    if (exists) throw new Error("User already exists");

    const newUser = InMemoryDB.createUser(email, password, role);
    setCurrentUser(newUser);
    LocalDatabase.save();

    // Persist currentUser
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    return newUser;
  };

  const login = (email, password) => {
    LocalDatabase.load();

    const user = InMemoryDB.users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) throw new Error("Invalid email or password");

    setCurrentUser(user);

    // Persist currentUser
    localStorage.setItem("currentUser", JSON.stringify(user));

    return user;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
  };

  const createBlog = (title, content) => {
    if (!currentUser) throw new Error("Not logged in");
    const blog = InMemoryDB.addBlog(title, content, currentUser.uid);
    LocalDatabase.save();
    return blog;
  };

  const editBlog = (id, title, content) => {
    if (!currentUser) throw new Error("Not logged in");
    const blog = InMemoryDB.editBlog(id, title, content, currentUser.uid);
    LocalDatabase.save();
    return blog;
  };

  const deleteBlog = (id) => {
    if (!currentUser) throw new Error("Not logged in");
    const isAdmin = currentUser.role === "admin";
    const result = InMemoryDB.deleteBlog(id, currentUser.uid, isAdmin);
    LocalDatabase.save();
    return result;
  };

  const listBlogs = () => {
    return InMemoryDB.listBlogs();
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        signup,
        login,
        logout,
        createBlog,
        editBlog,
        deleteBlog,
        listBlogs,
        loading, // Include loading in the context value
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
