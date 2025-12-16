const Home = () => {
  return (
    <div className="container mt-5 text-center" style={{ maxWidth: "1100px" }}>
      {/* ———— כותרת ———— */}
      <h1 className="display-4 fw-bold mb-3">
        Bienvenido a la Clínica de Medicina China
      </h1>

      <p className="lead">
        Tratamientos naturales y personalizados para mejorar tu salud.
      </p>

      <hr className="my-4" />

      {/* טיפולים */}
      <h3 className="mt-4">Nuestros Tratamientos</h3>

      <div className="row mt-3 justify-content-center">
        {/* --- כרטיס 1 --- */}
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm">
            <img
              src="/fotos/foto1.png"
              className="card-img-top"
              alt="Acupuntura"
            />
            <div className="card-body">
              <h5 className="card-title">Acupuntura</h5>
              <p className="card-text">
                Equilibrio energético y alivio del dolor.
              </p>
              <button className="btn btn-outline-primary w-100">
                Más info
              </button>
            </div>
          </div>
        </div>

        {/* --- כרטיס 2 --- */}
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm">
            <img
              src="/fotos/foto5.png"
              className="card-img-top"
              alt="Ventosas"
            />
            <div className="card-body">
              <h5 className="card-title">Ventosas</h5>
              <p className="card-text">
                Descontracturación y mejor circulación.
              </p>
              <button className="btn btn-outline-primary w-100">
                Más info
              </button>
            </div>
          </div>
        </div>

        {/* --- כרטיס 3 --- */}
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm">
            <img
              src="/fotos/foto4.png"
              className="card-img-top"
              alt="Hierbas Chinas"
            />
            <div className="card-body">
              <h5 className="card-title">Hierbas Chinas</h5>
              <p className="card-text">Tratamientos herbales personalizados.</p>
              <button className="btn btn-outline-primary w-100">
                Más info
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* מוצרים */}
      <h3 className="mt-5">Productos Naturales</h3>

      <div className="row mt-3 justify-content-center">
        {/* מוצר 1 */}
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm">
            <img
              src="/fotos/foto6.png"
              className="card-img-top"
              alt="Infusiones"
            />
            <div className="card-body">
              <h5 className="card-title">Infusiones Medicinales</h5>
              <p className="card-text">Relajación y equilibrio digestivo.</p>
              <button className="btn btn-success w-100">Comprar</button>
            </div>
          </div>
        </div>

        {/* מוצר 2 */}
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm">
            <img src="/fotos/foto7.png" className="card-img-top" alt="Kits" />
            <div className="card-body">
              <h5 className="card-title">Kits de Bienestar</h5>
              <p className="card-text">Set completo para cuidado natural.</p>
              <button className="btn btn-success w-100">Comprar</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
