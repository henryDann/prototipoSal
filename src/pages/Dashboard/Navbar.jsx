import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <h2 className={styles.logo}>PrototipoCorp</h2>

      <div className={styles.userBox}>
        <img
          src="https://i.pravatar.cc/40"
          alt="user"
          className={styles.avatar}
        />
        <span className={styles.username}>Usuario</span>
      </div>
    </header>
  );
}
