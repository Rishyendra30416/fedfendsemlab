export class CourseRefgController {
    private courseRefgService: CourseRefgService;

    constructor(courseRefgService: CourseRefgService) {
        this.courseRefgService = courseRefgService;
    }

    public async getAllCourses(req, res) {
        try {
            const courses = await this.courseRefgService.getAllCourses();
            res.status(200).json(courses);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching courses', error });
        }
    }

    public async getCourseById(req, res) {
        const { id } = req.params;
        try {
            const course = await this.courseRefgService.getCourseById(id);
            if (course) {
                res.status(200).json(course);
            } else {
                res.status(404).json({ message: 'Course not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error fetching course', error });
        }
    }

    public async createCourse(req, res) {
        const courseData = req.body;
        try {
            const newCourse = await this.courseRefgService.createCourse(courseData);
            res.status(201).json(newCourse);
        } catch (error) {
            res.status(500).json({ message: 'Error creating course', error });
        }
    }

    public async updateCourse(req, res) {
        const { id } = req.params;
        const courseData = req.body;
        try {
            const updatedCourse = await this.courseRefgService.updateCourse(id, courseData);
            if (updatedCourse) {
                res.status(200).json(updatedCourse);
            } else {
                res.status(404).json({ message: 'Course not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error updating course', error });
        }
    }

    public async deleteCourse(req, res) {
        const { id } = req.params;
        try {
            const deleted = await this.courseRefgService.deleteCourse(id);
            if (deleted) {
                res.status(204).send();
            } else {
                res.status(404).json({ message: 'Course not found' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error deleting course', error });
        }
    }
}