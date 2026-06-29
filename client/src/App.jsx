import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Home from "./pages/Home";

import { useAuth } from "./context/AuthContext";

function App() {

    const { token } = useAuth();

    return (

        <Routes>

            <Route
                path="/"
                element={
                    token
                        ? <Navigate to="/home" replace />
                        : <Login />
                }
            />

            <Route
                path="/home"
                element={
                    token
                        ? <Home />
                        : <Navigate to="/" replace />
                }
            />

        </Routes>

    );

}

export default App;