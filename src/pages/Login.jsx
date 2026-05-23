import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginUser } from "../features/authSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";


const Login = () => {

    const [username, setUsername] = useState("emilys");
    const [password, setPassword] = useState("emilyspass");

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        const res = await dispatch(
            loginUser({ username, password })
        );

        if (res.meta.requestStatus === "fulfilled") {
            navigate("/home");
        } else {
            // error message is set in authSlice
            // use toast for user feedback
            const msg = res.payload || "Login failed";
            toast.error(msg);
        }
    };

    return (
        <form onSubmit={handleLogin}>
            <input
                placeholder="Username"
                value={username}
                onChange={(e) =>
                    setUsername(e.target.value)
                }

            />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) =>
                    setPassword(e.target.value)
                }
            />
            <button>Login</button>
        </form>
    );
}

export default Login;
