import { EventCalenderController } from '../src/features/event-calender/eventCalender.controller';
import { EventCalenderService } from '../src/features/event-calender/eventCalender.service';

describe('EventCalenderController', () => {
    let eventCalenderController: EventCalenderController;
    let eventCalenderService: EventCalenderService;

    beforeEach(() => {
        eventCalenderService = new EventCalenderService();
        eventCalenderController = new EventCalenderController(eventCalenderService);
    });

    it('should create an event', async () => {
        const eventData = { title: 'Test Event', date: '2023-10-01' };
        jest.spyOn(eventCalenderService, 'createEvent').mockResolvedValue(eventData);

        const result = await eventCalenderController.createEvent(eventData);
        expect(result).toEqual(eventData);
    });

    it('should fetch all events', async () => {
        const events = [{ title: 'Test Event', date: '2023-10-01' }];
        jest.spyOn(eventCalenderService, 'getAllEvents').mockResolvedValue(events);

        const result = await eventCalenderController.getAllEvents();
        expect(result).toEqual(events);
    });

    it('should fetch an event by id', async () => {
        const event = { id: 1, title: 'Test Event', date: '2023-10-01' };
        jest.spyOn(eventCalenderService, 'getEventById').mockResolvedValue(event);

        const result = await eventCalenderController.getEventById(1);
        expect(result).toEqual(event);
    });

    it('should delete an event', async () => {
        jest.spyOn(eventCalenderService, 'deleteEvent').mockResolvedValue(true);

        const result = await eventCalenderController.deleteEvent(1);
        expect(result).toBe(true);
    });
});