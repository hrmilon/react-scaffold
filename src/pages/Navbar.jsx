import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="flex justify-center items-center p-4 space-x-4">
            <Link to="/">Home</Link>
            <Link to="/menu">Menu</Link>
        </nav>
    )
}

export default Navbar;