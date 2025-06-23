import { Link } from "react-router";
import { useContext, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { useNavigate } from "react-router";
import { FcGoogle } from "react-icons/fc";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import Swal from "sweetalert2";
import { sendPasswordResetEmail } from "firebase/auth";
import { useRef } from "react";
import { auth } from "../../Authentication/firebase.init";

const Login = () => {
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { signInUser, SignInWithGoogle, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const emailRef = useRef(null);
  const handleResetPassword = () => {
    if (!emailRef.current?.value) {
      // Add null check
      setErrorMessage("Please enter your email first");
      return;
    }
    console.log(emailRef.current.value);
    const email = emailRef.current.value;
    setErrorMessage(" ");
    sendPasswordResetEmail(auth, email)
      .then(() => {
        Swal.fire({
          title: "A password reset email is sent.Please check your email",
          icon: "success",
          draggable: true,
        });
      })
      .catch((err) => {
        setErrorMessage(err.message);
      });
  };
  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    setErrorMessage("");

    // Password validation
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    if (!passwordRegex.test(password)) {
      setErrorMessage(
        "Password must have one lowercase, one uppercase, one digit, and be 6 characters or longer."
      );
      return;
    }

    // Sign in user
    signInUser(email, password)
      .then((result) => {
        const loggedUser = result.user;
        Swal.fire({
          title: `${loggedUser.displayName} you are successfully logged in`,
          icon: "success",
          draggable: true,
        });
        navigate("/");
      })
      .catch((error) => {
        return Swal.fire({
          icon: "error",
          title: "Oops...",
          text: `${error.message}`,
        });
      });
  };

  const handleGoogleSignup = () => {
    SignInWithGoogle()
      .then((result) => {
        const loggedUser = result.user;
        Swal.fire({
          title: `${loggedUser.displayName} you are successfully logged in`,
          icon: "success",
          draggable: true,
        });

        setUser(result.user);
        navigate("/");
      })
      .catch((err) => setErrorMessage(err.message));
  };

  return (
    <div className="mx-auto max-w-7xl my-10 flex justify-center px-6 md:px-20">
      <div className="card bg-base-100 w-full max-w-sm shadow-sm border border-green-600">
        <div className="card-body">
          <h2 className="text-2xl text-center font-[inter-font]">Login</h2>
          <form onSubmit={handleLogin}>
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              ref={emailRef}
              className="input"
              placeholder="Email"
              required
            />

            <div className="relative">
              <label className="label">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="input"
                placeholder="Password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-6 top-6 btn btn-xs"
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </button>
            </div>

            <div onClick={handleResetPassword}>
              <a className="link link-hover">Forgot password?</a>
            </div>

            {errorMessage && <p className="text-red-600">{errorMessage}</p>}

            <button
              type="submit"
              className="btn btn-neutral bg-green-600 border-none text-lg mt-4 w-full"
            >
              Login
            </button>
          </form>

          <p className="text-center text-lg font-bold my-2">or</p>

          <div>
            <button
              onClick={handleGoogleSignup}
              className="cursor-pointer py-2 bg-base-200 w-full rounded flex items-center justify-center border border-green-400 gap-2"
            >
              <FcGoogle size={25} />
              Logged with Google
            </button>
          </div>

          <p className="text-center mt-4">
            New user? Please{" "}
            <Link className="text-blue-500 underline" to="/register">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
