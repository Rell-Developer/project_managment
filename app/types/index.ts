export type MemberT = {
    id: number;
    first_name: string;
    last_name: string;
    gender: string;
    position:string;
    email: string;
}

export type ProjectT = {
    id: number;
    name: string;
    start_date: string;
    deadline: string;
    currency: string;
    status: string;
    priority: string;
    members: MemberT[];
}

export type ValueGraphT = {
    value: number,
    name: string
}

export type GraphsT = {
    statusProjects: ValueGraphT[];
    priorityProjects: ValueGraphT[];
    projectsPerMonths: ValueGraphT[];
}

export type GraphPropsT = {
    htmlId: string, 
    data: ValueGraphT[], 
    title: string, 
    subtitle?: string 
}

export type ProjectCardPropsT = {
    project: ProjectT;
}

export type PriorityCardPropsT = {
    project: ProjectT;
}

export type MemberAvatarPropsT = {
    member: MemberT
}

export type NavItemProps = {
    title: string; 
    direction: string; 
    icon: string;
}

export type SpinnerPropsT = {
    title?: string;
}