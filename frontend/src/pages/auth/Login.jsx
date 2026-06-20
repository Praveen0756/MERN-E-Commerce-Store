import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useLoginMutation } from "../../redux/api/usersSlice";
import { setCredentials } from "../../redux/features/auth/authSlice";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import Loader from "../../components/Loader";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [login, { isLoading }] = useLoginMutation();

  const { userInfo } = useSelector((state) => state.auth);

  const { search } = useLocation();
  const sp = new URLSearchParams(search);
  const redirect = sp.get("redirect") || "/";

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [navigate, redirect, userInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await login({ email, password }).unwrap();

      dispatch(setCredentials({ ...res }));
    } catch (error) {
      toast.error(error?.data?.message || error.message);
    }
  };

  return (
    <div>
      <section className="min-h-screen flex items-center justify-center px-6 lg:px-16">
        {/* Form Section */}
        <div className="w-full lg:w-1/2 max-w-lg">
          <h1 className="text-3xl font-semibold mb-6">Sign In</h1>

          <form onSubmit={submitHandler}>
            <div className="mb-5">
              <label htmlFor="email" className="block mb-2 text-sm font-medium">
                Email Address
              </label>

              <input
                type="email"
                id="email"
                className="w-full p-3 border rounded-lg text-black"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-5">
              <label
                htmlFor="password"
                className="block mb-2 text-sm font-medium"
              >
                Password
              </label>

              <input
                type="password"
                id="password"
                className="w-full p-3 border rounded-lg text-black"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              disabled={isLoading}
              type="submit"
              className="w-full bg-pink-500 text-white py-3 rounded-lg hover:bg-pink-600 transition"
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </button>

            {isLoading && <Loader />}
          </form>

          <div className="mt-6">
            <p>
              New Customer?{" "}
              <Link
                to={redirect ? `/register?redirect=${redirect}` : "/register"}
                className="text-pink-500 hover:underline"
              >
                Register
              </Link>
            </p>
          </div>
        </div>

        {/* Image Section */}
        <div className="hidden lg:flex lg:w-1/2 justify-center">
          <img
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe"
            alt="Login"
            className="w-full max-w-2xl h-[700px] object-cover rounded-2xl shadow-xl"
          />
        </div>
      </section>
    </div>
  );
};

export default Login;
