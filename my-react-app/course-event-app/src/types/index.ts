export interface CourseRefg {
    id: string;
    title: string;
    description: string;
    duration: number; // duration in hours
}

export interface EventCalender {
    id: string;
    title: string;
    date: Date;
    location: string;
    description?: string; // optional
}