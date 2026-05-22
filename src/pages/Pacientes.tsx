const pacientes = [
  { id: 1, nombre: "Carlos", edad: 45 },
  { id: 2, nombre: "María", edad: 32 }
];

export default function Pacientes() {
  return (
    <>
      
      
    <main className="main">
    <h2>Pacientes</h2>

    <table>
      <tr>
        <th>ID</th>
        <th>Nombre</th>
        <th>Edad</th>
      </tr>

      <tbody>
          {pacientes.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nombre}</td>
              <td>{u.edad}</td>
            </tr>
          ))}
        </tbody>
    
    </table>
  </main>
    </>
  );
}