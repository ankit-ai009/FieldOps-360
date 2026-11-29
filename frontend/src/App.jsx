import { useState } from "react";
import Auth from "./components/Auth.jsx";
import Shell from "./components/Shell.jsx";

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("u") || "null"));
  if (!user) return <Auth onAuth={setUser} />;
  return <Shell user={user} out={() => { localStorage.clear(); setUser(null); }} />;
}
