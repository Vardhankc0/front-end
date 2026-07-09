import { Link } from "react-router-dom";

export default function Navbar(){

    const logout=()=>{

        localStorage.clear();

        window.location="/";

    }

    return(

        <div>

            <Link to="/dashboard">Dashboard</Link>

            {" | "}

            <Link to="/activities">Activities</Link>

            {" | "}

            <Link to="/recommendations">Recommendations</Link>

            {" | "}

            <button onClick={logout}>
                Logout
            </button>

            <hr/>

        </div>

    )

}