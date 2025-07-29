import { Link } from "react-router-dom";

function Home() {
    return (
        <>
            <h1>Starter for <span className="text-gradient">React</span></h1>
            <div className="flex items-center justify-center">
                <p>Do Linking work?</p>
                <button className="bg-orange-500 rounded mx-3">
                    <Link to={"/menu"} className="btn btn-primary ml-4">Click Here to Check </Link>
                </button>
            </div>
        </>
    );
}

export default Home;