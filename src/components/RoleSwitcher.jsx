import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function RoleSwitcher() {
  const { role, setRole } = useContext(AppContext);

  return (
    <select
      value={role}
      onChange={(e) => setRole(e.target.value)}
className="border px-2 py-2 md:px-3 md:py-2 rounded 
bg-gray-400 text-black 
dark:bg-gray-800 dark:text-white 
text-sm md:text-base"
    >
      <option value="viewer">Viewer</option>
      <option value="admin">Admin</option>
    </select>
  );
}