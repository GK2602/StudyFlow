import { useState, useEffect, useReducer } from "react";
import "../CSSfiles/loginPage.css"
import toast, { Toaster } from "react-hot-toast"
import { postAPI } from "../API/Client.js";
import { useNavigate } from "react-router-dom";
import { LoginDetailsReducer, initialState } from "../Reducer/LoginDetailsReducer.jsx";
import { useUserDispatch } from "../Reducer/UserContext.jsx";

function Login() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [Username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useUserDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log({
      Username,
      password,
    });
    let payload = { Username, password }
    const res = await postAPI(`/AuthController/checkUser`, payload);
    console.log("Res-->", res?.scode)
    if (res?.scode === '01') {
      toast.success("Signed in successfully!");

      dispatch({ type: "USER_DETAILS", payload: res?.details });

      navigate("/DashBoard")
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
              <h2>Welcome back</h2>

              <p>
                Sign in to pick up where you left off.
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


              {/* Password */}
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
              <div className="forgot-container">

                <button
                  type="button"
                  className="forgot-password"
                >
                  Forgot password?
                </button>

              </div>


              {/* Sign in */}
              <button
                type="submit"
                className="sign-in-button"
              >
                Sign in
              </button>

            </form>


            {/* Sign up */}
            <div className="signup-container">

              <span>
                New to StudyFlow?
              </span>

              <button
                type="button"
                className="create-account"
                onClick={() => navigate("/CreateAccount")}
              >
                Create account
              </button>

            </div>

          </div>

        </main>


        {/* Footer */}
        <footer className="login-footer">
          Focus <span>•</span> Learn <span>•</span> Revise
        </footer>

      </div></>
  );
}

export default Login; 