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