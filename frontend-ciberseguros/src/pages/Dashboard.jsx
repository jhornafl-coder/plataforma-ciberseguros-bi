import { useEffect, useState } from 'react';
import axios from 'axios';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement, ArcElement
} from 'chart.js';

// Registrar los componentes de Chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, PointElement, LineElement, ArcElement);

export default function Dashboard() {
  const [datos, setDatos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtroAseguradora, setFiltroAseguradora] = useState('Todas');

  useEffect(() => {
    const fetchDatos = async () => {
      try {
        const res = await axios.get('http://127.0.0.1:8000/api/dashboard');
        setDatos(res.data.datos);
      } catch (error) {
        console.error("Error cargando dashboard", error);
      }
      setLoading(false);
    };
    fetchDatos();
  }, []);

  if (loading) return <h3 className="text-center mt-5">Cargando Dashboard...</h3>;
  if (datos.length === 0) return <h3 className="text-center mt-5 text-warning">No hay datos en el Data Warehouse. Ejecuta el ETL primero.</h3>;

  // --- FILTRADO ---
  const datosFiltrados = filtroAseguradora === 'Todas' 
    ? datos 
    : datos.filter(d => d.Nombre_Aseguradora === filtroAseguradora);

  // --- CÁLCULO DE KPIs ---
  const totalIncidentes = datosFiltrados.length;
  const perdidaTotal = datosFiltrados.reduce((acc, curr) => acc + curr.Costo_Estimado, 0);
  const tiempoPromedio = datosFiltrados.reduce((acc, curr) => acc + curr.Tiempo_Resolucion_Horas, 0) / (totalIncidentes || 1);

  // --- PREPARACIÓN DE DATOS PARA GRÁFICOS ---
  // 1. Gráfico de Barras (Ataques por Tipo)
  const ataquesCount = {};
  datosFiltrados.forEach(d => { ataquesCount[d.Nombre_Ataque] = (ataquesCount[d.Nombre_Ataque] || 0) + 1; });
  
  const barData = {
    labels: Object.keys(ataquesCount),
    datasets: [{ label: 'Cantidad de Incidentes', data: Object.values(ataquesCount), backgroundColor: '#63b3ed' }]
  };

  // 2. Gráfico Circular (Severidad)
  const severidadCount = {};
  datosFiltrados.forEach(d => { severidadCount[d.Nivel_Severidad] = (severidadCount[d.Nivel_Severidad] || 0) + 1; });

  const doughnutData = {
    labels: Object.keys(severidadCount),
    datasets: [{ data: Object.values(severidadCount), backgroundColor: ['#e53e3e', '#ed8936', '#38a169', '#3182ce'] }]
  };

  // 3. Gráfico Lineal (Simulando evolución, usando datos reales de costos)
  const lineData = {
    labels: datosFiltrados.map((d, i) => `Incidente ${i+1}`),
    datasets: [{ label: 'Costo Estimado (S/)', data: datosFiltrados.map(d => d.Costo_Estimado), borderColor: '#f56565', tension: 0.3 }]
  };

  // Lista única de aseguradoras para el filtro
  const aseguradoras = ['Todas', ...new Set(datos.map(d => d.Nombre_Aseguradora))];

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="text-info">Paso 7: Dashboard Analítico</h3>
        
        {/* FILTRO */}
        <select className="form-select w-auto bg-dark text-white border-secondary" value={filtroAseguradora} onChange={(e) => setFiltroAseguradora(e.target.value)}>
          {aseguradoras.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
      </div>

      {/* KPIs (Tarjetas) */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card p-3 text-center border-info">
            <h5>Total Incidentes</h5>
            <h2 className="text-info">{totalIncidentes}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 text-center border-danger">
            <h5>Pérdida Estimada</h5>
            <h2 className="text-danger">  S/ {perdidaTotal.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card p-3 text-center border-warning">
            <h5>Tiempo Prom. Resolución</h5>
            <h2 className="text-warning">{tiempoPromedio.toFixed(1)} hrs</h2>
          </div>
        </div>
      </div>

      {/* Gráficos */}
      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card p-3">
            <h5 className="text-center">Incidentes por Tipo de Ataque</h5>
            <Bar data={barData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
          </div>
        </div>
        <div className="col-md-6 mb-4">
          <div className="card p-3">
            <h5 className="text-center">Distribución por Severidad</h5>
            <div style={{ height: '250px' }} className="d-flex justify-content-center">
              <Doughnut data={doughnutData} />
            </div>
          </div>
        </div>
        <div className="col-md-12">
          <div className="card p-3">
            <h5 className="text-center">Evolución de Costos por Incidente</h5>
            <Line data={lineData} options={{ responsive: true }} />
          </div>
        </div>
      </div>
    </div>
  );
}