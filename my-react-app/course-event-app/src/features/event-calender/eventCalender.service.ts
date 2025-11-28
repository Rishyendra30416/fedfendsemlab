export class EventCalenderService {
    private events: any[] = [];

    public getAllEvents(): any[] {
        return this.events;
    }

    public getEventById(id: string): any | undefined {
        return this.events.find(event => event.id === id);
    }

    public createEvent(eventData: any): any {
        const newEvent = { id: this.generateId(), ...eventData };
        this.events.push(newEvent);
        return newEvent;
    }

    public updateEvent(id: string, updatedData: any): any | undefined {
        const eventIndex = this.events.findIndex(event => event.id === id);
        if (eventIndex !== -1) {
            this.events[eventIndex] = { ...this.events[eventIndex], ...updatedData };
            return this.events[eventIndex];
        }
        return undefined;
    }

    public deleteEvent(id: string): boolean {
        const eventIndex = this.events.findIndex(event => event.id === id);
        if (eventIndex !== -1) {
            this.events.splice(eventIndex, 1);
            return true;
        }
        return false;
    }

    private generateId(): string {
        return Math.random().toString(36).substr(2, 9);
    }
}