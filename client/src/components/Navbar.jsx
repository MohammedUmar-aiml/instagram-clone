import "../styles/Navbar.css";

export default function Navbar({ logout }) {

    return (

        <nav className="navbar">

            <div className="logo">
                📸 Instagram
            </div>

            <div className="nav-center">

                <input
                    className="search"
                    placeholder="Search..."
                />

            </div>

            <div className="nav-right">

                <button
                    className="logout-btn"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>

        </nav>

    );

}