"use client"
import { useEffect, useState } from "react";
import ProjectsDB from "@/app/lib/projects.json";
import { PieGraph, BarGraph } from "../components/Graphs";
import type { GraphsT } from "../types";
import Spinner from "../components/Spinner";


const GraphsPage = () => {
    const [graphs, setGraphs] = useState<GraphsT>({
        statusProjects:[],
        priorityProjects:[],
        projectsPerMonths:[]
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const init = async () => {
            setTimeout(async() => {
                // Obtenemos los proyectos por estatus
                const statusProjects = calculateStatusProjects();
                // Obtenemos los proyectos por prioridad
                const priorityProjects = calculateProrityProjects();
                // Obtenemos los proyectos por meses
                const projectsPerMonths = calculateProjectsPerMonths();
                
                // Establecemos valor
                setGraphs({
                    statusProjects,
                    priorityProjects,
                    projectsPerMonths
                });
                // Quitamos el spinner
                setLoading(false);
            }, 500);
        };
        init();
	}, []);


    // Metodo para obtener la cantidad de proyectos por estatus
    const calculateStatusProjects = () => {
        const status = ["Por iniciar","En progreso","Completado","Detenido","Cancelado"];
        return status.map( statu => {
            return { 
                value: [...ProjectsDB].filter( projectDB => projectDB.status == statu).length,
                name: statu
            }
        });
    }

    // Metodo para obtener la cantidad de proyectos por prioridad
    const calculateProrityProjects = () => {
        const priorities = ["Bajo","Normal","Medio","Alto","Urgente"];
        return priorities.map( priority => {
            return {
                value: [...ProjectsDB].filter( projectDB => projectDB.priority == priority).length,
                name: priority
            }
        });
    }

    // Metodo para obtener la cantidad de proyectos iniciados por mes
    const calculateProjectsPerMonths = () => {
        let dateSplit = [];
        const projects = [...ProjectsDB];
        const values = [
            { name: "Enero", value: 0 },
            { name: "Febrero", value: 0 },
            { name: "Marzo", value: 0 },
            { name: "Abril", value: 0 },
            { name: "Mayo", value: 0 },
            { name: "Junio", value: 0 },
            { name: "Julio", value: 0 },
            { name: "Agosto", value: 0 },
            { name: "Septiembre", value: 0 },
            { name: "Octubre", value: 0 },
            { name: "Noviembre", value: 0 },
            { name: "Diciembre", value: 0 },
        ];
        
        projects.forEach( project => {
            dateSplit = project.start_date.split("/");
            values[new Date(`${dateSplit[1]}/${dateSplit[0]}/${dateSplit[2]}`).getMonth()]["value"]++;
        });

        return values;
    }

    return (
        <section className="w-full md:w-5/6 mx-auto py-5">
            <div className="grid grid-cols-12 mt-5 w-full gap-4">
                {
                    loading  ? 
                        <div className="col-span-12">
                            <Spinner title="Cargando estadisticas..."/>
                        </div>
                        :
                        <>
                            {/* Grafico 1 */}
                            <PieGraph 
                                title="Proyectos por Estatus"
                                htmlId="totalStatusProjects" 
                                data={graphs["statusProjects"]}
                            />
                            {/* Grafico 2 */}
                            <PieGraph 
                                title="Proyectos por Prioridad"
                                htmlId="totalPrioritiesProjects" 
                                data={graphs["priorityProjects"]}
                            />
                            {/* Grafico 3 */}
                            <BarGraph 
                                title="Proyectos iniciados por mes"
                                htmlId="projectsPerMonths" 
                                data={graphs["projectsPerMonths"]}
                            />
                        </>
                }
            </div>
        </section>
    )
}

export default GraphsPage;