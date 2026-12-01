export default function StagingArea({ datos }) {
  if (!datos || datos.length === 0) {
    return <p className="text-warning">No hay datos en Staging. Sube un archivo en la Pestaña 1.</p>;
  }

  // Obtenemos las columnas del primer objeto
  const columnas = Object.keys(datos[0]);

  return (
    <div>
      <h3 className="text-info mb-3">Paso 2: Staging Area (Datos Crudos)</h3>
      <p>Estos son los datos tal cual llegaron del Excel (sin limpiar).</p>
      
      <div className="table-responsive">
        <table className="table table-dark table-striped table-hover table-bordered border-secondary">
          <thead>
            <tr>
              {columnas.map(col => <th key={col}>{col}</th>)}
            </tr>
          </thead>
          <tbody>
            {datos.map((fila, index) => (
              <tr key={index}>
                {columnas.map(col => <td key={col}>{fila[col] !== null ? String(fila[col]) : 'NULL'}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}