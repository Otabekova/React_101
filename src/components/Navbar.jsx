import { Link } from "react-router";

function Navbar ()  {
  return (
    <>
      <nav>
        <div className="logo">Dilafruz</div>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
         <li>
            <Link to="/about">About</Link>
          </li>
           <li>
            <Link to="/cart">Cart</Link>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;