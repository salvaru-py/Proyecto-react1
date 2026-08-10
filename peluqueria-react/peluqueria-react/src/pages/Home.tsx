export default function Home() {
  return (
    <div className="container text-center my-4">
      <img
        src="/image/peluqueria.jpg" 
        alt="Peluquería React"
        className="img-fluid rounded mb-4"
        style={{ maxHeight: "400px", objectFit: "cover" }}
      />
      <h1 className="text-primary">Bienvenido a Peluquería React</h1>
      <p className="lead text-secondary">Tu estilo, nuestro cuidado </p>
      <a href="/servicios" className="btn btn-warning btn-lg mt-3">
        Ver Servicios
      </a>
    </div>
  );
}
