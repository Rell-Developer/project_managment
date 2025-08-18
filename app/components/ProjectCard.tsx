import Link from "next/link";
import { MemberAvatarPropsT, MemberT, PriorityCardPropsT, ProjectCardPropsT } from "../types";

// Encabezado de la tabla de proyectos
const HeaderTable = () => {
    return(
        <div className="hidden md:grid grid-cols-12 bg-color2 border rounded shadow px-3 py-4 font-bold uppercase">
            <div className="col-span-12 md:col-span-2 lg:col-span-2 xl:col-span-5">Nombre del proyecto</div>
            <div className="col-span-2 lg:col-span-2 xl:col-span-1">Fecha de Inicio</div>
            <div className="col-span-2 lg:col-span-2 xl:col-span-1">Deadline</div>
            <div className="col-span-1 md:col-span-2 lg:col-span-1">Moneda</div>
            <div className="col-span-2 lg:col-span-1">Estatus</div>
            <div className="col-span-1 md:col-span-2 lg:col-span-2 xl:col-span-1">Prioridad</div>
            <div className="block md:hidden lg:block md:col-span-2">Miembros</div>
        </div>
    )
}

// Fila del proyecto
const ProjectCard = ({ project }: ProjectCardPropsT) => {
    return (
        <Link href={`/project/${project.id}`}>
            <div className={`${project.id % 2 == 0 ? "bg-color3":"bg-color2"} grid grid-cols-12  border rounded shadow p-3 font-bold items-center mt-1 md:mt-0 hover:cursor-pointer hover:bg-color4 transition-all`}>
                <div className="col-span-12 md:col-span-2 xl:col-span-5 flex space-x-1">
                    <span className="text-2xl md:text-base">
                        { project.name }
                    </span>
                </div>
                <div className="col-span-12 md:col-span-2 lg:col-span-2 xl:col-span-1 flex md:block space-x-1">
                    <span className="block md:hidden">Fecha Inicio:</span>
                    <p className="font-normal md:font-bold">
                        { project.start_date }
                    </p>
                </div>
                <div className="col-span-12 md:col-span-2 lg:col-span-2 xl:col-span-1 flex md:block space-x-1">
                    <span className="block md:hidden">Deadline:</span>
                    <p className="font-normal md:font-bold">
                        { project.deadline }
                    </p>
                </div>
                <div className="col-span-12 md:col-span-2 lg:col-span-1 flex md:block  space-x-1">
                    <span className="block md:hidden">Moneda:</span>
                    <p className="font-normal md:font-bold">
                        { project.currency }
                    </p>
                </div>
                <div className="col-span-12 md:col-span-2 lg:col-span-1 flex md:block space-x-1">
                    <span className="block md:hidden">Estatus:</span>
                    <p className="font-normal md:font-bold">
                        { project.status }
                    </p>
                </div>
                <div className="col-span-12 md:col-span-2 lg:col-span-2 xl:col-span-1 flex md:block space-x-1">
                    <span className="md:hidden">Prioridad:</span>
                    <PriorityCard project={project}/>
                </div>
                <div className="col-span-12 block md:hidden lg:block md:col-span-2 mt-2 md:mt-0">
                    <div className="w-full flex space-x-1 mx-1">
                        {
                            project.members.slice(0,3).map( (member:MemberT) => 
                                <MemberAvatarCircle member={member} key={member.id}/>
                            )
                        }
                        {
                            project.members.length > 3 && 
                            <div className="bg-zinc-400 rounded-full w-8 h-8 lg:w-7 lg:h-7 text-center items-center flex justify-center font-normal uppercase">
                                +{ project.members.length - 3 }
                            </div>
                        }
                    </div>
                </div>
            </div>
        </Link>
    )
};

// Member avatar cicle
const MemberAvatarCircle = ({ member }: MemberAvatarPropsT) => {
    return (
        <div key={member.first_name} className="bg-blue-500 rounded-full w-8 h-8 lg:w-7 lg:h-7 text-center items-center flex justify-center font-normal uppercase">
            { member.first_name[0]}
        </div>
    )
}

// Tarjeta de prioridad
const PriorityCard = ({ project }: PriorityCardPropsT) => {
    // Metodo para obtener las clases segun la prioridad
    const getColorPriority = (priority: string) => {
        switch (priority) {
            case "Urgente":
                return { card:"md:bg-red-200", circle: "bg-red-600", text:"text-red-600" };
            case "Alto":
                return { card:"md:bg-orange-200", circle: "bg-orange-600", text:"text-orange-600" };
            case "Medio":
                return { card:"md:bg-yellow-200", circle: "bg-yellow-600", text:"text-yellow-600" };
            case "Normal":
                return { card:"md:bg-green-200", circle: "bg-green-600", text:"text-green-600" };
            case "Bajo":
                return { card:"md:bg-blue-200", circle: "bg-blue-600", text:"text-blue-600" };
            default:
                return {
                    card: "md:bg-color2",
                    circle: "bg-slate-100",
                    title: "text-slate-100",
                }
        }
    }

    return (
        <div className={`${getColorPriority(project.priority).card} md:py-2 md:px-3 rounded-lg flex items-center space-x-1`}>
            <div className={`${getColorPriority(project.priority).circle} p-1 rounded-full`}></div>
            <p className={`${getColorPriority(project.priority).text}`}>
            { project.priority }
            </p>
        </div>
    )
}


export {
    PriorityCard,
    HeaderTable
}

export default ProjectCard;