export interface Job{
    id:string,
    title:string,
    client:string,
    status:"Open" | "In Progress" | "Completed",
    budget:number,
    dueDate:string,
}