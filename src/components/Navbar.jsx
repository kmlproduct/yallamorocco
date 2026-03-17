import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <img className={styles.logo} src="/yallamorocco_logo.svg" />

      <div className={styles.links}>
        <Link to="/">Home</Link>
        <Link to="/matches">Matches</Link>
        <Link to="/map">Map</Link>
        <Link to="/hotels">Hotels</Link>
        <Link to="/restaurants">Restaurants</Link>
      </div>
    </nav>
  );
}

export default Navbar;