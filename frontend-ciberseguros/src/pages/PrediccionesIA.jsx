import { useState, useEffect } from 'react';
import axios from 'axios';

export default function PrediccionesIA() {
  // Estados para los menús desplegables
  const [listaAseguradoras, setListaAseguradoras] = useState([]);
  const [listaAtaques, setListaAtaques] = useState([]);
  
  // Estados para los valores seleccionados
  const [aseguradora, setAseguradora] = useState('');
  const [ataque, setAtaque] = useState('');
  
  const [resultado, setResultado] = useState(null);
  const [loading, setLoading] = useState(false);

  // REEMPLAZA CON TU URL DE NGROK ACTUAL (asegúrate de que termine en /predecir)
  const URL_COLAB = "https://relive-tweed-compactly.ngrok-free.dev/predecir";

  // Cargar las listas desde el Backend al iniciar el componente
  useEffect(() => {
    const cargarCatalogos = async () => {
      try {
        const res = await axios.get('http://127.0.0.1:8000/api/catalogos');
        
        // Llenar los menús con los datos reales de SQL Server
        setListaAseguradoras(res.data.aseguradoras);
        setListaAtaques(res.data.ataques);

        // Seleccionar el primero por defecto
        if (res.data.aseguradoras.length > 0) setAseguradora(res.data.aseguradoras[0]);
        if (res.data.ataques.length > 0) setAtaque(res.data.ataques[0]);
        
      } catch (error) {
        console.error("Error cargando catálogos", error);
      }
    };
    cargarCatalogos();
  }, []);

  const predecir = async () => {
    setLoading(true);
    setResultado(null); // Limpiar resultado anterior
    try {
      const res = await axios.post(URL_COLAB, 
        {
          aseguradora: aseguradora,
          ataque: ataque
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'ngrok-skip-browser-warning': 'true' 
          }
        }
      );
      setResultado(res.data);
    } catch (error) {
      console.error(error);
      alert("Error conectando con Google Colab. Revisa la consola.");
    }
    setLoading(false);
  };

  return (
    <div className="text-center py-4">
      <h3 className="text-info mb-4">Paso 5: Predicciones con Machine Learning</h3>
      
      <div className="row justify-content-center mb-4">
        <div className="col-md-5">
          <label className="form-label">Aseguradora:</label>
          <select 
            className="form-select bg-dark text-white border-secondary" 
            value={aseguradora} 
            onChange={(e) => setAseguradora(e.target.value)}
          >
            {/* Aquí mapeamos TODAS las aseguradoras de tu Excel */}
            {listaAseguradoras.map((aseg, index) => (
              <option key={index} value={aseg}>{aseg}</option>
            ))}
          </select>
        </div>
        
        <div className="col-md-5">
          <label className="form-label">Tipo de Ataque:</label>
          <select 
            className="form-select bg-dark text-white border-secondary" 
            value={ataque} 
            onChange={(e) => setAtaque(e.target.value)}
          >
             {/* Aquí mapeamos TODOS los ataques */}
            {listaAtaques.map((atq, index) => (
              <option key={index} value={atq}>{atq}</option>
            ))}
          </select>
        </div>
      </div>

      <button className="btn btn-success btn-lg" onClick={predecir} disabled={loading}>
        {loading ? 'Consultando IA...' : '🔮 Predecir Severidad'}
      </button>

      {resultado && (
        <div className="card mt-4 p-4 mx-auto" style={{maxWidth: '600px', border: '2px solid #38a169'}}>
          <h4 className="text-success">Resultado del Modelo</h4>
          <hr />
          <h2 className="display-4 text-warning">{resultado.severidad_predicha}</h2>
          <p className="lead">{resultado.mensaje}</p>
        </div>
      )}
    </div>
  );
}