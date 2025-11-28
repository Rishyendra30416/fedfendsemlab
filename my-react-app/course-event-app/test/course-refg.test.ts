import request from 'supertest';
import { app } from '../../src/app';
import { CourseRefgService } from '../../src/features/course-refg/courseRefg.service';
import { CourseRefgController } from '../../src/features/course-refg/courseRefg.controller';

jest.mock('../../src/features/course-refg/courseRefg.service');

describe('CourseRefgController', () => {
    let courseRefgController: CourseRefgController;
    let courseRefgService: CourseRefgService;

    beforeEach(() => {
        courseRefgService = new CourseRefgService();
        courseRefgController = new CourseRefgController(courseRefgService);
    });

    it('should fetch all course references', async () => {
        const mockCourses = [{ id: 1, name: 'Course 1' }, { id: 2, name: 'Course 2' }];
        (courseRefgService.getAllCourses as jest.Mock).mockResolvedValue(mockCourses);

        const response = await request(app).get('/api/course-refg');

        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockCourses);
    });

    it('should create a new course reference', async () => {
        const newCourse = { name: 'New Course' };
        (courseRefgService.createCourse as jest.Mock).mockResolvedValue({ id: 3, ...newCourse });

        const response = await request(app).post('/api/course-refg').send(newCourse);

        expect(response.status).toBe(201);
        expect(response.body).toEqual({ id: 3, ...newCourse });
    });

    it('should handle errors when fetching courses', async () => {
        (courseRefgService.getAllCourses as jest.Mock).mockRejectedValue(new Error('Database error'));

        const response = await request(app).get('/api/course-refg');

        expect(response.status).toBe(500);
        expect(response.body).toEqual({ message: 'Database error' });
    });
});