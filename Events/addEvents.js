import { EventEmitter } from 'node:events'
import { createAlert } from '../Utility/createAlert.js'

export const criticalEvent = new EventEmitter()

criticalEvent.on('critical-event', createAlert)