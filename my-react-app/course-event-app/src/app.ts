import express from 'express';
import { setCourseRefgRoutes } from './features/course-refg/courseRefg.routes';
import { setEventCalenderRoutes } from './features/event-calender/eventCalender.routes';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

setCourseRefgRoutes(app);
setEventCalenderRoutes(app);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});