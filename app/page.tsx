"use client"
import { useEffect, useState } from "react";
import ProjectCard, { HeaderTable } from "@/app/components/ProjectCard";
import ProjectsDB from "@/app/lib/projects.json";
import type { ProjectT } from "./types";
import Spinner from "./components/Spinner";

export default function Home() {
  
  const [projects, setProjects] = useState<ProjectT[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<ProjectT[]>([]);
  const [search, setSearch] = useState("");
  const [currency, setCurrency] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [loading, setLoading] = useState(true);

  // Aplicamos los filtros
  useEffect(() => {
    // Aplicamos filtros
    const applyFilters = () => {
      let newProjects = projects;
      
      if(search != ""){
        newProjects = newProjects.filter( project => project.name == search);
      }
    
      if (currency != "") {
        newProjects = newProjects.filter( project => project.currency == currency);
      }
    
      if (status != "") {
        newProjects = newProjects.filter( project => project.status == status);
      }
    
      if (priority != "") {
        newProjects = newProjects.filter( project => project.priority == priority);
      }
    
      setFilteredProjects(newProjects);
    }

    // Establecemos los proyectos cuando no esten llenos en el state
    if(projects.length == 0){
      const main = () => {
        setProjects(ProjectsDB);
        setFilteredProjects(ProjectsDB);
      }
      main();
    }else{
      // De lo contrario, solo aplicamos la logica de los filtros
      applyFilters();
    }
    setLoading(false);
  }, [search, currency, status, priority, projects]);
  

  return (
    <>
      {/* Main */}
      <main>
        <div className="px-5 mt-5 w-full grid grid-cols-12 items-center">
          {/* Buscador */}
          <div className="col-span-12 lg:col-span-4 xl:col-span-6">
            <input 
              className="w-full border shadow bg-color2 px-5 py-3 rounded-lg" 
              type="text" 
              name="search" 
              id="search" 
              placeholder="Buscar por nombre del proyecto"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {/* Filtros */}
          <div className="col-span-12 lg:col-span-8 xl:col-span-6 flex flex-col md:flex-row justify-end md:space-x-2 mt-2 space-y-2 md:space-y-0">
            <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="border shadow bg-color2 px-5 py-3 rounded-lg" name="filterbyCurrency" id="filterbyCurrency">
              <option value="">Filtrar por moneda</option>
              <option value="RSD">RSD</option>
              <option value="CNY">CNY</option>
              <option value="IDR">IDR</option>
              <option value="GTQ">GTQ</option>
              <option value="RUB">RUB</option>
              <option value="INR">INR</option>
              <option value="PHP">PHP</option>
              <option value="EUR">EUR</option>
              <option value="IRR">IRR</option>
              <option value="PLN">PLN</option>
              <option value="ARS">ARS</option>
              <option value="COP">COP</option>
              <option value="CZK">CZK</option>
              <option value="VND">VND</option>
              <option value="USD">USD</option>
              <option value="BGN">BGN</option>
              <option value="BRL">BRL</option>
              <option value="UAH">UAH</option>
              <option value="SAR">SAR</option>
              <option value="CAD">CAD</option>
              <option value="THB">THB</option>
              <option value="SEK">SEK</option>
              <option value="TMT">TMT</option>
              <option value="GNF">GNF</option>
              <option value="ILS">ILS</option>
              <option value="XOF">XOF</option>
              <option value="BDT">BDT</option>
              <option value="JPY">JPY</option>
              <option value="NGN">NGN</option>
              <option value="BOB">BOB</option>
              <option value="JOD">JOD</option>
              <option value="UYU">UYU</option>
              <option value="YER">YER</option>
              <option value="NOK">NOK</option>
              <option value="PKR">PKR</option>
              <option value="CUP">CUP</option>
            </select>
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="border shadow bg-color2 px-5 py-3 rounded-lg" name="filterbyStatus" id="filterbyStatus">
              <option value="">Filtrar por estatus</option>
              <option value="Por iniciar">Por Iniciar</option>
              <option value="En progreso">En Progreso</option>
              <option value="Completado">Completado</option>
              <option value="Detenido">Detenido</option>
              <option value="Cancelado">Cancelado</option>
            </select>
            <select value={priority} onChange={(e) => setPriority(e.target.value)} className="border shadow bg-color2 px-5 py-3 rounded-lg" name="filterbyPriority" id="filterbyPriority">
              <option value="">Filtrar por prioridad</option>
              <option value="Bajo">Bajo</option>
              <option value="Normal">Normal</option>
              <option value="Medio">Medio</option>
              <option value="Alto">Alto</option>
              <option value="Urgente">Urgente</option>
            </select>
          </div>
        </div>

        {/* Tabla */}
        <div className="p-5">
          {
            loading ? 
              <Spinner/>:
              <>
                {/* Header */}
                <HeaderTable/>
                {/* Body */}
                {
                  filteredProjects.map( item => 
                    <ProjectCard key={item.id} project={{ 
                      id: item.id,
                      name: item.name,
                      start_date: item.start_date,
                      deadline: item.deadline,
                      currency: item.currency,
                      status: item.status,
                      members: item.members,
                      priority: item.priority
                    }}/>
                  )
                }
              </>
          }
        </div>
      </main>
    </>
  );
}