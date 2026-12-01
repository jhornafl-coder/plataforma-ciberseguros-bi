import { useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import FuentesDatos from './pages/FuentesDatos';
import StagingArea from './pages/StagingArea';
import ProcesoETL from './pages/ProcesoETL';
import DataWarehouse from './pages/DataWarehouse';
import PrediccionesIA from './pages/PrediccionesIA';
import CapaSemantica from './pages/CapaSemantica';
import Dashboard from './pages/Dashboard';

function App() {
  const [activeTab, setActiveTab] = useState('1');
  const [datosStaging, setDatosStaging] = useState([]);

  const handleUploadSuccess = (datos) => {
    setDatosStaging(datos);
    setActiveTab('2'); 
  };

  const handleEtlSuccess = () => {
    setActiveTab('7'); 
  };

  return (
    <div className="container-fluid p-4">
      {/* HEADER CON TÍTULO Y SUBTÍTULO */}
      <div className="text-center mb-4">
        <h2 className="text-info fw-bold mb-2">Plataforma BI - Ciberseguros</h2>
        <p className="subtitle text-light fs-5">
          Análisis predictivo de incidentes cibernéticos en aseguradoras peruanas mediante machine learning y Big Data.
        </p>
      </div>
      
      {/* BARRA DE PESTAÑAS CUSTOM (DE LADO A LADO) */}
      <div className="nav-tabs-container mb-4">
        <ul className="nav nav-pills nav-fill nav-tabs-custom">
          <li className="nav-item">
            <button className={`nav-link ${activeTab === '1' ? 'active' : ''}`} onClick={() => setActiveTab('1')}>1. Fuentes Datos</button>
          </li>
          <li className="nav-item">
            <button className={`nav-link ${activeTab === '2' ? 'active' : ''}`} onClick={() => setActiveTab('2')}>2. Staging Area</button>
          </li>
          <li className="nav-item">
            <button className={`nav-link ${activeTab === '3' ? 'active' : ''}`} onClick={() => setActiveTab('3')}>3. Proceso ETL</button>
          </li>
          <li className="nav-item">
            <button className={`nav-link ${activeTab === '4' ? 'active' : ''}`} onClick={() => setActiveTab('4')}>4. Data Warehouse</button>
          </li>
          <li className="nav-item">
            <button className={`nav-link ${activeTab === '5' ? 'active' : ''}`} onClick={() => setActiveTab('5')}>5. IA Predicciones</button>
          </li>
          <li className="nav-item">
            <button className={`nav-link ${activeTab === '6' ? 'active' : ''}`} onClick={() => setActiveTab('6')}>6. KPIs</button>
          </li>
          <li className="nav-item">
            <button className={`nav-link ${activeTab === '7' ? 'active' : ''}`} onClick={() => setActiveTab('7')}>7. Dashboard</button>
          </li>
        </ul>
      </div>

      {/* CONTENIDO */}
      <div className="tab-content">
        {activeTab === '1' && <div className="card p-4"><FuentesDatos onUploadSuccess={handleUploadSuccess} /></div>}
        
        {activeTab === '2' && (
          <div className="card p-4">
            <StagingArea datos={datosStaging} />
            <div className="mt-4 text-end">
              <button className="btn btn-warning" onClick={() => setActiveTab('3')}>Ir al Proceso ETL →</button>
            </div>
          </div>
        )}
        
        {activeTab === '3' && <div className="card p-4"><ProcesoETL onEtlSuccess={handleEtlSuccess} /></div>}
        {activeTab === '4' && <div className="card p-4"><DataWarehouse /></div>}
        {activeTab === '5' && <div className="card p-4"><PrediccionesIA /></div>}
        {activeTab === '6' && <div className="card p-4"><CapaSemantica /></div>}
        {activeTab === '7' && <Dashboard />}
      </div>
    </div>
  );
}

export default App;