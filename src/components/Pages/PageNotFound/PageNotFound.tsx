import { Link } from "react-router-dom";
import styles from "./PageNotFound.module.css";

import pageNotFoundImg from "../../../../public/images/page-not-found.svg";

const PageNotFound = () => {
  return (
    <div className={styles.container}>
      <h1>PAGE NOT FOUND :(</h1>
      <p>
        Seems like you have been exploring areas that are not commonly ventured
        into.
      </p>
      <Link className={styles.link} to="/">
        Go to Home Page
      </Link>
      <img className={styles.image} src={pageNotFoundImg} />
    </div>
  );
};

export default PageNotFound;
