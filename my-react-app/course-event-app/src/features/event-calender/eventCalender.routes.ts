export const setEventCalenderRoutes = (app) => {
    const eventCalenderController = require('./eventCalender.controller');

    app.get('/api/events', eventCalenderController.getAllEvents);
    app.post('/api/events', eventCalenderController.createEvent);
    app.get('/api/events/:id', eventCalenderController.getEventById);
    app.put('/api/events/:id', eventCalenderController.updateEvent);
    app.delete('/api/events/:id', eventCalenderController.deleteEvent);
};