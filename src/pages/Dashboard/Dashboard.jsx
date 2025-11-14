import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import styles from "./Dashboard.module.css";

export default function Dashboard() {
  const logout = () => {
    localStorage.removeItem("auth");
    window.location.href = "/";
  };

  return (
    <div className={styles.layout}>
      <Navbar />

      <div className={styles.contentWrapper}>
        <Sidebar onLogout={logout} />

        <main className={styles.main}>
          <h1 className={styles.title}>Panel Corporativo</h1>

          <div className={styles.cards}>
            <div className={styles.card}>
              <h3>Usuarios activos</h3>
              <p className={styles.number}>1,245</p>
            </div>

            <div className={styles.card}>
              <h3>Ventas hoy</h3>
              <p className={styles.number}>$3,982</p>
            </div>

            <div className={styles.card}>
              <h3>Soporte abierto</h3>
              <p className={styles.number}>17</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

