import React from "react";
import { Link } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";

function Navbar() {
  return (
    <nav>
      <div>
        <Link to="/">Home</Link>{" "}
        <Link to="/favorites" style={{ marginLeft: "20px" }}>
          Favorites
        </Link>
      </div>
      <DarkModeToggle />
    </nav>
  );
}

export default Navbar;
// import React from "react";
// import { Link } from "react-router-dom";

// function Navbar() {
//   return (
//     <nav>
//       <Link to="/">Home</Link>
//       <Link to="/favorites">Favorites</Link>
//     </nav>
//   );
// }

// export default Navbar;

// import React from "react";
// import { Link } from "react-router-dom";

// function Navbar() {
//   return (
//     <nav style={{ padding: "10px", background: "#141414", color: "#fff" }}>
//       <Link to="/" style={{ marginRight: "20px", color: "#fff" }}>Home</Link>
//       <Link to="/favorites" style={{ color: "#fff" }}>Favorites</Link>
//     </nav>
//   );
// }

// export default Navbar;
