import { criticalEvent } from "../Events/addEvents.js";

export function getCriticalEvents(data) {
    if(data.severity.toUpperCase() === 'CRITICAL') {
        criticalEvent.emit('critical-event', data)
    }
}