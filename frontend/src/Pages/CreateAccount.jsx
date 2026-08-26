import { useState, useEffect } from "react";
import "../CSSfiles/loginPage.css"
import toast, { Toaster } from "react-hot-toast"
import { postAPI } from "../API/Client.js";
import { useNavigate } from "react-router-dom";

const CreateAccount = () => {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [Username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [mobileNumber, setmobileNumber] = useState("");



    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log({
            Username,
            password,
            mobileNumber
        });
        let payload = { Username, password, mobileNumber }
        const res = await postAPI(`/CreateAccount/CreateUser`, payload);
        
        if (res?.scode === '01') {
            toast.success("Account Created successfully!");
            navigate("/Login")
        } else {
            toast.error(
                res?.sdesc ||
                res?.details ||
                "Invalid username or password."
            );
        }

    };

    return (
        <><Toaster position="top-right" />
            <div className="login-page">

                {/* Header */}
                <header className="login-header">
                    <div className="brand">StudyFlow</div>
                </header>


                {/* Main */}
                <main className="login-main">

                    <h1 className="ready-title">
                        Ready to study?
                    </h1>

                    <div className="login-card">

                        <div className="card-header">
                            <h2>Welcome to StudyFlow</h2>

                            <p>
                                CREATE ACCOUNT
                            </p>
                        </div>


                        <form onSubmit={handleSubmit}>

                            {/* Username */}
                            <div className="form-group">

                                <label htmlFor="Username">
                                    Username
                                </label>

                                <input
                                    id="Username"
                                    type="Username"
                                    placeholder="Enter your username"
                                    value={Username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required />

                            </div>


                            {/* password */}
                            <div className="form-group">

                                <label htmlFor="password">
                                    Password
                                </label>

                                <div className="password-input">

                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required />

                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                        aria-label={showPassword
                                            ? "Hide password"
                                            : "Show password"}
                                    >
                                        {showPassword ? "Hide" : "Show"}
                                    </button>

                                </div>

                            </div>



                            {/* Forgot password */}
                            {/* mobileNumber */}
                            <div className="form-group">

                                <label htmlFor="password">
                                    Unique Code
                                </label>

                                <div className="password-input">

                                    <input
                                        id="mobileNumber"
                                        placeholder="Enter your Code"
                                        value={mobileNumber}
                                        onChange={(e) => setmobileNumber(e.target.value)}
                                        required />

                                </div>

                            </div>


                            {/* Sign in */}
                            <button
                                type="submit"
                                className="sign-in-button"
                            >
                                Create Account
                            </button>

                        </form>


                        {/* Sign up */}
                        <div className="signup-container">

                            <span>
                                Already Have An Account?
                            </span>

                            <button
                                type="button"
                                className="create-account"
                                onClick={() => navigate("/Login")}
                            >
                                Back to Sign in
                            </button>

                        </div>

                    </div>

                </main>


                {/* Footer */}
                <footer className="login-footer">
                    Focus <span>•</span> Learn <span>•</span> Revise
                </footer>

            </div></>
    )
}

export default CreateAccount
