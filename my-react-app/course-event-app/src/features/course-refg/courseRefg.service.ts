export class CourseRefgService {
    private courses: any[] = [];

    public getAllCourses(): any[] {
        return this.courses;
    }

    public getCourseById(id: string): any | undefined {
        return this.courses.find(course => course.id === id);
    }

    public addCourse(course: any): void {
        this.courses.push(course);
    }

    public updateCourse(id: string, updatedCourse: any): boolean {
        const index = this.courses.findIndex(course => course.id === id);
        if (index !== -1) {
            this.courses[index] = { ...this.courses[index], ...updatedCourse };
            return true;
        }
        return false;
    }

    public deleteCourse(id: string): boolean {
        const index = this.courses.findIndex(course => course.id === id);
        if (index !== -1) {
            this.courses.splice(index, 1);
            return true;
        }
        return false;
    }
}