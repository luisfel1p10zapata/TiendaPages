import React from "react";

export const Content = () => {

  return (
    <div className="container py-5" style={{ backgroundColor: "#f1f5f9"}}>

      {/* TITULO */}
      <h2 className="fw-bold text-center mb-4">
        Gestión de Productos - NovaShop
      </h2>

      {/* FORMULARIO */}
      <div className="card shadow border-0 mb-5">

        <div className="card-header bg-dark text-white fw-bold">
          Agregar Producto
        </div>

        <div className="card-body">

          <div className="row g-3">

            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Nombre del producto"
              />
            </div>

            <div className="col-md-4">
              <input
                type="number"
                className="form-control"
                placeholder="$ Precio"
              />
            </div>

            <div className="col-md-4">
              <input
                type="number"
                className="form-control"
                placeholder="Stock"
              />
            </div>

            <div className="col-md-12">
              <textarea
                className="form-control"
                placeholder="Descripción"
              ></textarea>
            </div>

            {/* NUEVO INPUT IMAGEN */}
            <div className="col-md-12">
              <label className="form-label fw-semibold">
                <i className="bi bi-image me-2"></i>
                Imagen del producto
              </label>

              <input
                type="file"
                className="form-control"
                accept="image/*"
              />
            </div>

            {/* BOTONES */}
            <div className="col-md-12 text-center">

              {/* BOTON AGREGAR CON ICONO */}
              <button className="btn btn-success me-2">
                <i className="bi bi-basket2-fill me-2"></i>
                Agregar ha Catalogo
              </button>

              {/* BOTON LIMPIAR */}
              <button className="btn btn-outline-dark">
                <i className="bi bi-eraser me-2"></i>
                Limpiar
              </button>

            </div>

          </div>

        </div>

      </div>

      {/* PRODUCTOS */}
      <div className="row g-4">

        {/* Producto 1 */}
        <div className="col-md-4">
          <div className="card shadow border-0 h-100">

            <img
              src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
              className="card-img-top"
              style={{ height: "220px", objectFit: "cover" }}
            />

            <div className="card-body text-center">

              <h5 className="fw-bold">
                Laptop Gamer
              </h5>

              <p className="text-muted">
                Alto rendimiento RTX
              </p>

              <h6 className="text-primary fw-bold">
                $4.800.000 COP
              </h6>

              <p className="text-muted">
                Stock: 12
              </p>

              <span className="badge bg-success mb-3">
                En stock
              </span>

              <div className="d-flex justify-content-center gap-2">

                <button className="btn btn-light text-primary">
                  <i className="bi bi-pencil-square"></i> Editar
                </button>

                <button className="btn btn-light text-danger">
                  <i className="bi bi-trash"></i> Eliminar
                </button>

              </div>

            </div>

          </div>
        </div>

        {/* Producto 2 */}
        <div className="col-md-4">
          <div className="card shadow border-0 h-100">

            <img
              src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
              className="card-img-top"
              style={{ height: "220px", objectFit: "cover" }}
            />

            <div className="card-body text-center">

              <h5 className="fw-bold">
                Smartphone Ultra
              </h5>

              <p className="text-muted">
                Cámara profesional
              </p>

              <h6 className="text-primary fw-bold">
                $2.400.000 COP
              </h6>

              <p className="text-muted">
                Stock: 3
              </p>

              <span className="badge bg-warning text-dark mb-3">
                Pocas unidades
              </span>

              <div className="d-flex justify-content-center gap-2">

                <button className="btn btn-light text-primary">
                  <i className="bi bi-pencil-square"></i> Editar
                </button>

                <button className="btn btn-light text-danger">
                  <i className="bi bi-trash"></i> Eliminar
                </button>

              </div>

            </div>

          </div>
        </div>

        {/* Producto 3 */}
        <div className="col-md-4">
          <div className="card shadow border-0 h-100">

            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
              className="card-img-top"
              style={{ height: "220px", objectFit: "cover" }}
            />

            <div className="card-body text-center">

              <h5 className="fw-bold">
                Smartwatch Pro
              </h5>

              <p className="text-muted">
                Tecnología avanzada
              </p>

              <h6 className="text-primary fw-bold">
                $850.000 COP
              </h6>

              <p className="text-muted">
                Stock: 0
              </p>

              <span className="badge bg-danger mb-3">
                Agotado
              </span>

              <div className="d-flex justify-content-center gap-2">

                <button className="btn btn-light text-primary">
                  <i className="bi bi-pencil-square"></i> Editar
                </button>

                <button className="btn btn-light text-danger">
                  <i className="bi bi-trash"></i> Eliminar
                </button>

              </div>

            </div>

          </div>
        </div>

        {/* Producto 4 */}
        <div className="col-md-4">
          <div className="card shadow border-0 h-100">

            <img
              src="https://panamericana.vtexassets.com/arquivos/ids/493046/audifonos-beige-inalambricos-tipo-diadema-sony-wh-ch520-3-27242925489.jpg?v=638187165221930000"
              className="card-img-top"
              style={{ height: "220px", objectFit: "cover" }}
            />

            <div className="card-body text-center">

              <h5 className="fw-bold">
                Audífonos Sony
              </h5>

              <p className="text-muted">
                Cancelación de ruido
              </p>

              <h6 className="text-primary fw-bold">
                $350.000 COP
              </h6>

              <p className="text-muted">
                Stock: 7
              </p>

              <span className="badge bg-success mb-3">
                En stock
              </span>

              <div className="d-flex justify-content-center gap-2">

                <button className="btn btn-light text-primary">
                  <i className="bi bi-pencil-square"></i> Editar
                </button>

                <button className="btn btn-light text-danger">
                  <i className="bi bi-trash"></i> Eliminar
                </button>

              </div>

            </div>

          </div>
        </div>

        {/* Producto 5 */}
        <div className="col-md-4">
          <div className="card shadow border-0 h-100">

            <img
              src="https://www.mipcparquecentral.com/cdn/shop/files/Lenovo_Tab_M10_Plus_Gen_3_tablet_sale.jpg?v=1733783387"
              className="card-img-top"
              style={{ height: "220px", objectFit: "cover" }}
            />

            <div className="card-body text-center">

              <h5 className="fw-bold">
                Tablet Lenovo
              </h5>

              <p className="text-muted">
                Pantalla Full HD
              </p>

              <h6 className="text-primary fw-bold">
                $900.000 COP
              </h6>

              <p className="text-muted">
                Stock: 2
              </p>

              <span className="badge bg-warning text-dark mb-3">
                Pocas unidades
              </span>

              <div className="d-flex justify-content-center gap-2">

                <button className="btn btn-light text-primary">
                  <i className="bi bi-pencil-square"></i> Editar
                </button>

                <button className="btn btn-light text-danger">
                  <i className="bi bi-trash"></i> Eliminar
                </button>

              </div>

            </div>

          </div>
        </div>

        {/* Producto 6 */}
        <div className="col-md-4">
          <div className="card shadow border-0 h-100">

            <img
              src="https://metrocamaras.com/cdn/shop/files/Camara_CANON_SX70_HS_Super_Zoom_1.png?v=1720879934
              "
              className="card-img-top"
              style={{ height: "220px", objectFit: "cover" }}
            />

            <div className="card-body text-center">

              <h5 className="fw-bold">
                Cámara Canon
              </h5>

              <p className="text-muted">
                Fotografía profesional
              </p>

              <h6 className="text-primary fw-bold">
                $3.200.000 COP
              </h6>

              <p className="text-muted">
                Stock: 0
              </p>

              <span className="badge bg-danger mb-3">
                Agotado
              </span>

              <div className="d-flex justify-content-center gap-2">

                <button className="btn btn-light text-primary">
                  <i className="bi bi-pencil-square"></i> Editar
                </button>

                <button className="btn btn-light text-danger">
                  <i className="bi bi-trash"></i> Eliminar
                </button>

              </div>

            </div>

          </div>
        </div>

      </div>

    </div>
  );
}

export default Content;