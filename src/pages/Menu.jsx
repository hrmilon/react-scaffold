import { Link } from "react-router-dom";

const Menu = () => {
    return (
        <div className="px-50">
            #Inlcludes <br />
            -Zustand <br />
            - Simple Routing Setup {"{react-router-dom}"} <br />
            - Dynamic Routing Example  <br />
            - Error Page Example  <br />
            - Basic Navbar Example  <br />
            <br />
            <Link to={'/test/slug-example'} className="btn btn-primary ml-4">
                Click Here to Check Dynamic Routing
            </Link>

        </div>
    );
}

export default Menu;