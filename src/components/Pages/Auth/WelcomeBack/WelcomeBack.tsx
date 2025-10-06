import { useEffect, useState } from "react";
import styles from "./WelcomeBack.module.css";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../../../contexts/AuthContext";

const WelcomeBack = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  useEffect(() => {
    if (currentUser) {
      navigate("/");
    }
  }, []);

  return (
    <div className={styles.welcomeBox}>
      <h2>WELCOME BACK!</h2>
      <div className={styles.authBtns}>
        <Link
          className={`${styles.loginBtn} ${
            location.pathname === "/login" ? styles.active : ""
          }`}
          to={"/login"}
        >
          Login
        </Link>

        <Link
          className={`${styles.loginBtn} ${
            location.pathname === "/signup" ? styles.active : ""
          }`}
          to={"/signup"}
        >
          Signup
        </Link>
      </div>
    </div>
  );
};

export default WelcomeBack;
