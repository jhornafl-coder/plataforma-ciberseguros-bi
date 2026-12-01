import { useState } from 'react';
import axios from 'axios';

export default function ProcesoETL({ onEtlSuccess }) {
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState(false);

  const ejecutarETL = async () => {
    setLoading(true);
    setMensaje('');
    setError(false);

    try {
      const res = await axios.post('http://127.0.0.1:8000/api/etl');
      setMensaje(res.data.mensaje);
      setTimeout(() => onEtlSuccess(), 2000); // Espera 2 segundos y pasa al Dashboard
    } catch (err) {
      setError(true);
      setMensaje('Error en ETL: ' + (err.response?.data?.detail || err.message));
    }
    setLoading(false);
  };

  return (
    <div className="text-center py-5">
      <h3 className="text-info mb-3">Paso 3: Proceso ETL (Limpieza de Datos)</h3>
      <p>Haz clic en el botón para extraer los datos crudos, limpiarlos y cargarlos al Data Warehouse (Copo de Nieve).</p>
      
      <button 
        className="btn btn-warning btn-lg mt-3" 
        onClick={ejecutarETL} 
        disabled={loading}
      >
        {loading ? 'Procesando Datos...' : '⚙️ Ejecutar Proceso ETL'}
      </button>

      {mensaje && (
        <div className={`alert mt-4 ${error ? 'alert-danger' : 'alert-success'}`}>
          {mensaje}
          {!error && <br/>}
          {!error && <small>Redirigiendo al Dashboard en unos segundos...</small>}
        </div>
      )}
    </div>
  );
}