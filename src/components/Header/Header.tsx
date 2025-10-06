import NavLink from "./NavLink";
import styles from "./Header.module.css";
import logoImg from "../../../public/images/logo.avif";
import Hamburger from "../Layout/HamburgerButton/Hamburger";
import MobileNav from "./MobileNav/MobileNav";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

function Header({ showBackdrop, setShowBackdrop }: any) {
  const location = useLocation();
  const { login, currentUser, logout } = useAuth();

  const navLinks = [
    { title: "Home", link: "/" },
    { title: "Watch", link: "/watch" },
    { title: "Courses", link: "/courses" },
    { title: "About", link: "/about-us" },
    { title: "Contact", link: "/contact-us" },
    { title: "Swalath", link: "/swalath" },
  ];

  async function logoutHandler() {
    await logout();
  }

  return (
    <>
      <MobileNav
        showBackdrop={showBackdrop}
        setShowBackdrop={setShowBackdrop}
        currentUser={currentUser}
        logoutHandler={logoutHandler}
      />
      <header
        className={`${styles.header} ${
          location.pathname != "/" ? styles.headerWhite : ""
        }`}
      >
        <div className={`${styles.logo} slideInFromLeft`}>
          <Link to={"/"}>
            <img src={logoImg} />
          </Link>
        </div>
        <nav className={styles.mainNav}>
          <ul className={styles.list}>
            {navLinks.map((navLink) => (
              <NavLink
                key={navLink.title}
                title={navLink.title}
                link={navLink.link}
                className={styles.navLink}
              />
            ))}
            {/* <span className={styles.supportUs}>
              <NavLink title="Support Us" link="/contact-us" />
            </span> */}
            {!currentUser ? (
              <>
                <NavLink
                  className={styles.navLink}
                  title="Login"
                  link="/login"
                />
                <NavLink
                  className={styles.navLink}
                  title="Signup"
                  link="/signup"
                />
              </>
            ) : (
              <>
                <NavLink
                  className={styles.navLink}
                  title={currentUser.email}
                  link="#"
                />
                <button className={styles.logout} onClick={logoutHandler}>
                  Logout
                </button>
              </>
            )}
          </ul>
        </nav>
        <Hamburger
          showBackdrop={showBackdrop}
          setShowBackdrop={setShowBackdrop}
        />
      </header>
    </>
  );
}

export default Header;
