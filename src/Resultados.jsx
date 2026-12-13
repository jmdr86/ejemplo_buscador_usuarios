export default function Resultados({ resultado }) {
  return (
    <div>
      <ul id="resultados">
        {resultado && resultado.map((user) => (
          <li key={user.id}>
            <p>Nombre: {user.firstName} {user.lastName}</p>
            <p>Email: {user.email}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}