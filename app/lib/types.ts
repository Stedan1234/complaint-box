export type Complaint = {
    id: string;
    title: string;
    description: string;
    category: string;
    department: string;
    status: 'open' | 'in_progress' | 'resolved';
    createdAt: string;
}