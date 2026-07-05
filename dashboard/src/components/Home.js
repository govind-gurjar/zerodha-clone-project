import React, { useEffect } from "react";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {

useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const urlToken = params.get("token");

  if (urlToken) {
    localStorage.setItem("token", urlToken);
    window.history.replaceState({}, "", "/");
  }

  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "https://zerodha-clone-project-sql1.onrender.com/login";
  }
}, []);

useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const token = params.get("token");

  if (token) {
    localStorage.setItem("token", token);

    console.log("Saved Dashboard Token:", localStorage.getItem("token"));
    
    window.history.replaceState({}, "", "/");
  }
}, []);

  return (
    <>
      <TopBar />
      <Dashboard />
    </>
  );
};

export default Home;
