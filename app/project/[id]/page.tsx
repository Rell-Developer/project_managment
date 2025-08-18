"use client"
import { useEffect, useState } from "react";
import ProjectsDB from "@/app/lib/projects.json";
import type { ProjectT } from "@/app/types";
import { useParams } from "next/navigation";
import { PriorityCard } from "@/app/components/ProjectCard";
import MemberCard from "@/app/components/Member";

const ProjectPage = () => {
    
    const [project, setProject] = useState<ProjectT>({
        name:"",
        members: [],
        start_date: "",
        deadline: "",
        status:"",
        priority:"",
        id: 0,
        currency: ""
    });
    const params = useParams();

    useEffect(()=>{
        // Si encontramos un id, buscamos el proyecto en el json
        if(params.id){
            const projectDB:ProjectT[] = ProjectsDB.filter( proj => proj.id == Number(params.id));
            if (projectDB) {
                setProject(projectDB[0]);
            }
        }
        
    },[params.id]);

    return (
        <div className="w-full md:w-5/6 xl:w-1/2 mx-auto bg-color1 shadow border rounded-lg p-5 mt-5">
            <div className="grid grid-cols-12">
                <div className="col-span-10">
                    <h2 className="font-bold text-3xl">{project.name}</h2>
                </div>
                    
                <div className="col-span-2">
                    <PriorityCard
                        project={project}
                    />
                </div>
            </div>
            <div className="grid grid-cols-12 mt-3">

                <div className="col-span-12 md:col-span-6 flex space-x-1">
                    <span className="font-bold">
                        Fecha de inicio: 
                    </span>
                    <span>
                        { project.start_date }
                    </span>
                </div>

                <div className="col-span-12 md:col-span-6 flex space-x-1">
                    <span className="font-bold">
                        Deadline:
                    </span>
                    <span>
                        { project.deadline }
                    </span>
                </div>

                <div className="col-span-12 md:col-span-6 flex space-x-1">
                    <span className="font-bold">
                        Moneda:
                    </span>
                    <span>
                        { project.currency }
                    </span>
                </div>

                <div className="col-span-12 md:col-span-6 flex space-x-1">
                    <span className="font-bold">
                        Estatus:
                    </span>
                    <span>
                        {project.status}
                    </span>
                </div>

                <hr className="col-span-12 my-3"/>

                <div className="col-span-12 grid grid-cols-12 gap-3">
                    <h4 className="col-span-12 font-bold">
                        Miembros del proyecto
                    </h4>

                    {
                        project.members.length > 0 && project.members.map(member =>
                            <MemberCard key={member.id} member={member}/>
                        )
                    }
                </div>
            </div>
        </div>
    )
}

export default ProjectPage;