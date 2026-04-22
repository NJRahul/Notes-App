import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex justify-center-safe gap-10 p-4 bg-white shadow w-full">
      <Link className="text-blue-500" to="/">Notes</Link> 
      <Link className="text-blue-500" to="/archive">Archive</Link> 
      <Link className="text-blue-500" to="/trash">Trash</Link>
    </nav>
  );
}

export default Navbar;