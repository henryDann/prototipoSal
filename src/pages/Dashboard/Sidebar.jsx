import { Link } from "react-router-dom";
import styles from "./Sidebar.module.css";

export default function Sidebar({ onLogout }) {
  return (
    <aside className={styles.sidebar}>
      <ul className={styles.menu}>
        <li className={styles.item}>
          <Link to="/">🏠 Inicio</Link>
        </li>

        <li className={styles.item}>
          <Link to="/reportes">📄 Reportes</Link>
        </li>

        <li className={styles.item}>
          <Link to="/usuarios">👥 Usuarios</Link>
        </li>

        <li className={styles.item}>
          <Link to="/configuracion">⚙️ Configuración</Link>
        </li>
      </ul>

      <button className={styles.logout} onClick={onLogout}>
        Cerrar sesión
      </button>
    </aside>
  );
}

