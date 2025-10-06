import styles from "./SocialContact.module.css";

const SocialContact = ({ title, content, type }: any) => {
  return (
    <div className={styles.socialContact}>
      <h2>{title}</h2>
      <p>
        {type === "phone" ? <a href={`tel:+${content}`}>{content}</a> : null}
        {type === "email" ? <a href={`mailto:${content}`}>{content}</a> : null}
      </p>
    </div>
  );
};

export default SocialContact;
