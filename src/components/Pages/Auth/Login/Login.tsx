import { useState } from "react";

import styles from "./Login.module.css";
import { useAuth } from "../../../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import FormControl from "../../../Layout/FormControl/FormControl";
import WelcomeBack from "../WelcomeBack/WelcomeBack";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, currentUser } = useAuth();
  const navigate = useNavigate();

  const handleLogIn = async (e: any) => {
    e.preventDefault();
    console.log("Log-in form submitted:", {
      email,
      password,
    });

    try {
      await login(email, password);
      navigate("/");
    } catch {
      console.log("failed to sign in");
    }
  };

  return (
    <div className={styles.container}>
      <WelcomeBack />
      <form onSubmit={handleLogIn}>
        <h1>LOG IN</h1>
        <FormControl
          label={"Email"}
          name={"email"}
          type={"email"}
          onChange={(value) => setEmail(value)}
        />
        <br />
        <br />

        <FormControl
          label={"Password"}
          name={"password"}
          type={"password"}
          onChange={(value) => setPassword(value)}
        />
        <br />
        <br />

        <button type="submit">Log In</button>
      </form>
    </div>
  );
};

export default Login;
