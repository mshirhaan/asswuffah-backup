import { Link } from "react-router-dom";
import styles from "./DigitalLibrary.module.css";
import ashraqaBaithCoverImg from "../../../../public/images/ashraqa-baith-cover.avif";
import alamSwalathCoverImg from "../../../../public/images/alam-swalath-cover.avif";

const ListItem = ({ book }: any) => {
  return (
    <div className={styles.bookContainer}>
      <img src={book.img} />
      <div>
        <h2>{book.title}</h2>
        <p></p>
        <Link to={book.link}>
          <button className="btn-primary">Read</button>{" "}
        </Link>
      </div>
    </div>
  );
};

const DigitalLibrary = () => {
  const books = [
    {
      title: "Ashraqa Baith",
      desc: "Read Ashraqa Baith and listen to audio",
      link: "/ashraqa-baith",
      img: ashraqaBaithCoverImg,
    },
    {
      title: "A'lam Swalath",
      desc: "Read Alam Swalath",
      link: "/alam-swalath",
      img: alamSwalathCoverImg,
    },
  ];

  return (
    <div className={styles.container}>
      <h1>Explore Our Diverse Collection of E-Books</h1>
      {books.map((book) => (
        <ListItem key={book.title} book={book} />
      ))}
    </div>
  );
};

export default DigitalLibrary;
