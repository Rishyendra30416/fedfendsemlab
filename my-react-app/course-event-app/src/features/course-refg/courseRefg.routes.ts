import { Router } from 'express';
import { CourseRefgController } from './courseRefg.controller';

const router = Router();
const courseRefgController = new CourseRefgController();

export function setCourseRefgRoutes(app) {
    app.use('/api/course-refg', router);
    
    router.get('/', courseRefgController.getAllCourses.bind(courseRefgController));
    router.get('/:id', courseRefgController.getCourseById.bind(courseRefgController));
    router.post('/', courseRefgController.createCourse.bind(courseRefgController));
    router.put('/:id', courseRefgController.updateCourse.bind(courseRefgController));
    router.delete('/:id', courseRefgController.deleteCourse.bind(courseRefgController));
}