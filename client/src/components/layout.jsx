import Navbar from "./Navbar";
import "../styles/Layout.css";

export default function Layout({ children, logout }) {

    return (

        <div className="layout">

            <Navbar logout={logout} />

            <main className="layout-container">

                {children}

            </main>

        </div>

    );

}