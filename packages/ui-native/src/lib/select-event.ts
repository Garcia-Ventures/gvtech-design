/**
 * Event passed to menu `onSelect` callbacks.
 * The contract types that argument as a DOM `Event`. Hermes does not always provide the constructor.
 */
export function selectEvent(): Event {
  if (typeof Event === 'function') {
    return new Event('select');
  }
  return { type: 'select' } as Event;
}
