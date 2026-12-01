export default function DataWarehouse() {
  const tablas = [
    { nombre: 'Dim_Tiempo', columnas: ['ID_Tiempo', 'Fecha', 'Anio', 'Mes', 'Trimestre'] },
    { nombre: 'Dim_Aseguradora', columnas: ['ID_Aseguradora', 'Nombre_Aseguradora', 'Tipo_Empresa'] },
    { nombre: 'Dim_TipoAtaque', columnas: ['ID_TipoAtaque', 'Nombre_Ataque', 'Categoria'] },
    { nombre: 'Dim_Severidad', columnas: ['ID_Severidad', 'Nivel_Severidad', 'Peso_Riesgo'] },
    { nombre: 'Dim_Empleado', columnas: ['ID_Empleado', 'Nombre_Empleado', 'Area'] },
  ];

  return (
    <div>
      <h3 className="text-info mb-4">Paso 4: Modelo de Datos (Copo de Nieve)</h3>
      <p className="mb-4">Así está estructurada la base de datos en SQL Server. La tabla de hechos se conecta con las dimensiones para optimizar las consultas.</p>
      
      {/* Tabla de Hechos (Centro) */}
      <div className="d-flex justify-content-center mb-4">
        <div className="card p-3 border-warning shadow-lg" style={{ width: '300px', borderWidth: '3px' }}>
          <h5 className="text-warning text-center">⭐ Fact_Incidentes</h5>
          <hr />
          <ul className="list-unstyled mb-0 text-center small">
            <li>ID_Incidente (PK)</li>
            <li>ID_Tiempo (FK)</li>
            <li>ID_Aseguradora (FK)</li>
            <li>ID_TipoAtaque (FK)</li>
            <li>ID_Severidad (FK)</li>
            <li>ID_Empleado (FK)</li>
            <li className="text-info mt-2">Costo_Estimado</li>
            <li className="text-info">Tiempo_Resolucion_Horas</li>
          </ul>
        </div>
      </div>

      {/* Dimensiones */}
      <div className="row justify-content-center">
        {tablas.map((tabla, index) => (
          <div className="col-md-4 mb-3" key={index}>
            <div className="card p-3 border-info h-100">
              <h6 className="text-info text-center border-bottom border-secondary pb-2">{tabla.nombre}</h6>
              <ul className="list-unstyled mb-0 small mt-2">
                {tabla.columnas.map((col, i) => (
                  <li key={i} className={i === 0 ? "text-warning" : "text-light"}>
                    {i === 0 ? '🔑 ' : '• '} {col}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}