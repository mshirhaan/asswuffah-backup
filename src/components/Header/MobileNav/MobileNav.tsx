import NavLink from "../NavLink";
import styles from "./MobileNav.module.css";

function MobileNav({
  showBackdrop,
  setShowBackdrop,
  currentUser,
  logoutHandler,
}: any) {
  const navLinks = [
    { title: "Home", link: "/" },
    { title: "Academy", link: "/academy" },
    { title: "Watch", link: "/watch" },
    { title: "Courses", link: "/courses" },
    { title: "Admissions", link: "/admissions" },
    { title: "About", link: "/about-us" },
    { title: "Contact", link: "/contact-us" },
  ];

  return (
    <nav className={`${styles.mobileNav} ${showBackdrop ? styles.open : ""}`}>
      <ul className={styles.mobileNavItems}>
        {navLinks.map((navLink) => (
          <NavLink
            key={navLink.title}
            title={navLink.title}
            link={navLink.link}
            className={styles.navLink}
            onClick={() => {
              setShowBackdrop(false);
            }}
          />
        ))}
        {!currentUser ? (
          <>
            <NavLink
              className={styles.navLink}
              title="Login"
              link="/login"
              onClick={() => {
                setShowBackdrop(false);
              }}
            />
            <NavLink
              className={styles.navLink}
              title="Signup"
              link="/signup"
              onClick={() => {
                setShowBackdrop(false);
              }}
            />
          </>
        ) : (
          <>
            <NavLink
              className={styles.navLink}
              title={currentUser.email}
              link="#"
            />
            <button
              className={styles.logout}
              onClick={() => {
                logoutHandler();
                setShowBackdrop(false);
              }}
            >
              Logout
            </button>
          </>
        )}
      </ul>
    </nav>
  );
}

export default MobileNav;
