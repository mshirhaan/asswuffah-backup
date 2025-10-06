import { useState } from "react";

import styles from "./Signup.module.css";
import { useAuth } from "../../../../contexts/AuthContext";
import FormControl from "../../../Layout/FormControl/FormControl";
import WelcomeBack from "../WelcomeBack/WelcomeBack";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const { signup, currentUser } = useAuth();

  const handleSignUp = async (e: any) => {
    const navigate = useNavigate();
    e.preventDefault();
    // You can implement your sign-up logic here
    console.log("Sign-up form submitted:", {
      email,
      password,
      confirmPassword,
    });

    try {
      await signup(email, password);
      navigate("/");
    } catch {
      console.log("failed to create an account");
    }
  };

  return (
    <div className={styles.container}>
      <WelcomeBack />

      <form onSubmit={handleSignUp}>
        <h1>SIGN UP</h1>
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

        <FormControl
          label={"Confirm Password"}
          name={"password"}
          type={"password"}
          onChange={(value) => setConfirmPassword(value)}
        />

        <br />
        <br />

        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
};

export default Signup;
