import { useState } from 'react';
import axios from 'axios';

export default function FuentesDatos({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return alert('Selecciona un archivo primero');
    
    const formData = new FormData();
    formData.append('file', file);

    setLoading(true);
    setMensaje('');
    
    try {
      // Conectamos con nuestro backend en Python (FastAPI)
      const res = await axios.post('http://127.0.0.1:8000/api/upload', formData);
      setMensaje(res.data.mensaje);
      onUploadSuccess(res.data.datos_preview); // Pasamos los datos a la Pestaña 2
    } catch (error) {
      console.error(error);
      setMensaje('Error al subir: ' + (error.response?.data?.detail || error.message));
    }
    setLoading(false);
  };

  return (
    <div>
      <h3 className="text-info mb-3">Paso 1: Ingesta de Datos</h3>
      <p>Sube el archivo Excel/CSV con los incidentes de ciberseguridad.</p>
      
      <input 
        type="file" 
        className="form-control mb-3 bg-dark text-white border-secondary" 
        onChange={handleFileChange} 
        accept=".xlsx, .xls, .csv"
      />
      
      <button className="btn btn-primary" onClick={handleUpload} disabled={loading}>
        {loading ? 'Subiendo...' : 'Subir a Staging Area'}
      </button>

      {mensaje && <div className="alert alert-info mt-3">{mensaje}</div>}
    </div>
  );
}