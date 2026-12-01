import { useState, useEffect } from 'react';
import axios from 'axios';

export default function CapaSemantica() {
  const [kpis, setKpis] = useState({
    totalIncidentes: 0,
    perdidaTotal: 0,
    tiempoPromedio: 0,
    tasaCriticos: 0,
    ataqueFrecuente: 'Calculando...'
  });

  useEffect(() => {
    const fetchKpis = async () => {
      try {
        const res = await axios.get('http://127.0.0.1:8000/api/dashboard');
        const datos = res.data.datos;
        
        if (datos.length > 0) {
          const total = datos.length;
          const perdida = datos.reduce((acc, curr) => acc + curr.Costo_Estimado, 0);
          const tiempo = datos.reduce((acc, curr) => acc + curr.Tiempo_Resolucion_Horas, 0) / total;
          const criticos = datos.filter(d => d.Nivel_Severidad === 'Crítico').length;

          // Calcular el ataque más frecuente
          const conteoAtaques = {};
          datos.forEach(d => {
            conteoAtaques[d.Nombre_Ataque] = (conteoAtaques[d.Nombre_Ataque] || 0) + 1;
          });
          let ataqueTop = 'Ninguno';
          let maxCount = 0;
          for (const [ataque, count] of Object.entries(conteoAtaques)) {
            if (count > maxCount) {
              maxCount = count;
              ataqueTop = ataque;
            }
          }

          setKpis({
            totalIncidentes: total,
            perdidaTotal: perdida,
            tiempoPromedio: tiempo,
            tasaCriticos: ((criticos / total) * 100).toFixed(1),
            ataqueFrecuente: ataqueTop
          });
        }
      } catch (error) {
        console.error("Error cargando KPIs", error);
      }
    };
    fetchKpis();
  }, []);

  // Función para formatear moneda en Soles (S/)
  const formatSoles = (valor) => {
    return valor.toLocaleString('es-PE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  return (
    <div>
      <h3 className="text-info mb-3 fw-bold">Paso 6: Capa Semántica y KPIs</h3>
      <p className="text-light mb-4">Indicadores clave de rendimiento calculados directamente desde el Data Warehouse (Copo de Nieve).</p>

      {/* TARJETAS KPI */}
      <div className="row mb-5">
        <div className="col-md-4 mb-3">
          <div className="card p-3 text-center border-info h-100 shadow-sm">
            <h6 className="text-secondary text-uppercase">Total Incidentes</h6>
            <h2 className="text-info fw-bold">{kpis.totalIncidentes}</h2>
          </div>
        </div>
        
        <div className="col-md-4 mb-3">
          <div className="card p-3 text-center border-danger h-100 shadow-sm">
            <h6 className="text-secondary text-uppercase">Pérdida Económica Total</h6>
            <h2 className="text-danger fw-bold">S/ {formatSoles(kpis.perdidaTotal)}</h2>
          </div>
        </div>
        
        <div className="col-md-4 mb-3">
          <div className="card p-3 text-center border-warning h-100 shadow-sm">
            <h6 className="text-secondary text-uppercase">Tiempo Prom. Resolución</h6>
            <h2 className="text-warning fw-bold">{kpis.tiempoPromedio.toFixed(1)} hrs</h2>
          </div>
        </div>

        <div className="col-md-6 mb-3">
          <div className="card p-3 text-center border-success h-100 shadow-sm">
            <h6 className="text-secondary text-uppercase">% Incidentes Críticos</h6>
            <h2 className="text-success fw-bold">{kpis.tasaCriticos}%</h2>
          </div>
        </div>

        <div className="col-md-6 mb-3">
          <div className="card p-3 text-center border-primary h-100 shadow-sm">
            <h6 className="text-secondary text-uppercase">Ataque Más Frecuente</h6>
            <h2 className="text-primary fw-bold">{kpis.ataqueFrecuente}</h2>
          </div>
        </div>
      </div>

      {/* DICCIONARIO DE DATOS */}
      <div className="card p-4 shadow-lg" style={{ border: '1px solid #2a4365' }}>
        <h5 className="text-info mb-3 fw-bold">📖 Diccionario de Datos (Metadatos)</h5>
        <p className="text-secondary small mb-3">Definiciones de negocio para entender cómo se calcula cada indicador.</p>
        <div className="table-responsive">
          <table className="table table-dark table-striped table-hover table-bordered border-secondary mb-0">
            <thead className="table-active">
              <tr>
                <th>KPI</th>
                <th>Definición de Negocio</th>
                <th>Fórmula / Cálculo SQL</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Total Incidentes</td>
                <td>Cantidad total de siniestros cibernéticos reportados por las aseguradoras.</td>
                <td><code>COUNT(ID_Incidente)</code></td>
              </tr>
              <tr>
                <td>Pérdida Económica</td>
                <td>Suma acumulada de todos los costos estimados por incidentes.</td>
                <td><code>SUM(Costo_Estimado)</code></td>
              </tr>
              <tr>
                <td>Tiempo Prom. Resolución</td>
                <td>Promedio de horas que toma contener y resolver un incidente.</td>
                <td><code>AVG(Tiempo_Resolucion_Horas)</code></td>
              </tr>
              <tr>
                <td>% Incidentes Críticos</td>
                <td>Proporción de ataques clasificados con severidad máxima.</td>
                <td><code>(COUNT(Severidad='Crítico') / Total) * 100</code></td>
              </tr>
              <tr>
                <td>Ataque Más Frecuente</td>
                <td>El tipo de ciberataque que más veces se ha registrado.</td>
                <td><code>MODE(Nombre_Ataque)</code></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}