export  interface Goal{
    id: string;
    title: string;
    descrpition: string | null;
    priority: number;
    created_at: string;
}

export interface GoalFormData{
    title: string;
    description: string;
}