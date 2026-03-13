import { useMemo, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { toast } from "react-hot-toast";
import "./Auth.css";

const Auth = () => {
  const [state, setState] = useState("login");
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { setShowUserLogin, setUser, axios, navigate } = useAppContext();

  const passwordStrength = useMemo(() => {
    if (!password) return "";
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    if (score <= 1) return "Weak";
    if (score === 2) return "Medium";
    return "Strong";
  }, [password]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (state === "register") {
      if (password.length < 6) {
        toast.error("Password should be at least 6 characters.");
        return;
      }

      if (password !== confirmPassword) {
        toast.error("Passwords do not match.");
        return;
      }
    }

    try {
      setSubmitting(true);

      const payload =
        state === "register"
          ? { name, email, password, city }
          : { email, password };
      const { data } = await axios.post(`/api/user/${state}`, payload);

      if (data.success) {
        toast.success(data.message);
        setUser(data.user);
        setShowUserLogin(false);
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Auth submit failed:", error);
      toast.error("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="auth-modal"
      onClick={() => setShowUserLogin(false)}
    >
      <form
        className="auth-form"
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="auth-header">
          🌱 Fertilizer Mart
        </div>

        <h2 className="auth-title">
          {state === "login"
            ? "Farmer Login"
            : "Create Farmer Account"}
        </h2>

        {/* NAME FIELD (REGISTER ONLY) */}
        {state === "register" && (
          <div className="auth-field">
            <label>Name</label>
            <input
              className="auth-input"
              type="text"
              placeholder="Farmer name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}

        {/* CITY / VILLAGE FIELD (REGISTER ONLY) */}
        {state === "register" && (
          <div className="auth-field">
            <label>City or Village</label>
            <input
              className="auth-input"
              type="text"
              placeholder="e.g., Nashik or Rampur"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
        )}

        {/* EMAIL */}
        <div className="auth-field">
          <label>Email</label>
          <input
            className="auth-input"
            type="email"
            placeholder="farmer@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* PASSWORD */}
        <div className="auth-field">
          <label>Password</label>

          <div className="password-wrapper">
            <input
              className="auth-input"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <span
              className="password-toggle"
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          {passwordStrength && (
            <p
              className={`auth-password-strength strength-${passwordStrength.toLowerCase()}`}
            >
              Password strength: {passwordStrength}
            </p>
          )}
        </div>

        {/* CONFIRM PASSWORD (REGISTER ONLY) */}
        {state === "register" && (
          <div className="auth-field">
            <label>Confirm Password</label>
            <input
              className="auth-input"
              type="password"
              placeholder="Re-enter password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              required
            />
          </div>
        )}

        {/* LOGIN HELP TEXT */}
        {state === "login" && (
          <>
            <p className="auth-helper">
              Use your main email so we can keep your fertilizer history together.
            </p>

            <p className="auth-helper-small">
              Trouble logging in? Email{" "}
              <a href="mailto:support@maatisakha.local">
                support@maatisakha.local
              </a>
            </p>
          </>
        )}

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          className="auth-button"
          disabled={submitting}
        >
          {submitting
            ? "Please wait..."
            : state === "login"
            ? "Enter Farm"
            : "Start Farming"}
        </button>

        {/* TOGGLE LOGIN/REGISTER */}
        <p className="auth-toggle">
          {state === "login" ? (
            <>
              New farmer?{" "}
              <span
                onClick={() =>
                  setState("register")
                }
              >
                Register
              </span>
            </>
          ) : (
            <>
              Already registered?{" "}
              <span
                onClick={() =>
                  setState("login")
                }
              >
                Login
              </span>
            </>
          )}
        </p>
      </form>
    </div>
  );
};

export default Auth;
