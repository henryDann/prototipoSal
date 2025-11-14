import { useState, useEffect } from "react";
import styles from "./UsuariosPage.module.css";

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    // Aquí cargarás los usuarios desde el backend
    // setUsuarios(response.data)
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Administración de Usuarios</h1>

      <div className={styles.header}>
        <button className={styles.btnPrimary}>+ Registrar usuario</button>

        <select className={styles.filter}>
          <option value="">Filtrar por rol</option>
          <option value="becario">Becario</option>
          <option value="encargado">Encargado</option>
          <option value="admin">Administrador</option>
        </select>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Rol</th>
              <th>Estado</th>
              <th style={{ textAlign: "center" }}>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {usuarios.length === 0 ? (
              <tr>
                <td colSpan="5" className={styles.empty}>
                  No hay usuarios registrados.
                </td>
              </tr>
            ) : (
              usuarios.map((u) => (
                <tr key={u.id}>
                  <td>{u.nombre}</td>
                  <td>{u.correo}</td>

                  <td>
                    <span className={`${styles.rol} ${styles[u.rol]}`}>
                      {u.rol}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`${styles.estado} ${
                        u.activo ? styles.activo : styles.inactivo
                      }`}
                    >
                      {u.activo ? "Activo" : "Inactivo"}
                    </span>
                  </td>

                  <td className={styles.actions}>
                    <button className={styles.btnEdit}>Editar</button>
                    <button className={styles.btnDelete}>Eliminar</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
