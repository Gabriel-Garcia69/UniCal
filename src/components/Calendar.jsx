import format from "date-fns/format";
import getDay from "date-fns/getDay";
import parse from "date-fns/parse";
import EventListSidebar from "./Sidebar";
import startOfWeek from "date-fns/startOfWeek";
import { useState } from "react";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import enUS from "date-fns/locale/en-US";

const locales = {
  "en-US": enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const events = [
  {
    id: 1,
    title: "Pagar inscripcion",
    allDay: true,
    start: new Date(2023, 10, 22),
    end: new Date(2023, 10, 22),
  },
  {
    id: 2,
    title: "Convocatorias de becas",
    start: new Date(2023, 10, 7),
    end: new Date(2023, 10, 10),
  },
  {
    id: 3,
    title: "Entregar Informe de Prototipo",
    start: new Date(2023, 10, 20),
    end: new Date(2023, 10, 23),
  },
];

function Calendary() {
  const [newEvent, setNewEvent] = useState({ title: "", start: "", end: "" });
  const [allEvents, setAllEvents] = useState(events);
  const [selectedEventId, setSelectedEventId] = useState(null);

  function handleAddEvent() {
    for (let i = 0; i < allEvents.length; i++) {
      const d1 = new Date(allEvents[i].start);
      const d2 = new Date(newEvent.start);
      const d3 = new Date(allEvents[i].end);
      const d4 = new Date(newEvent.end);

      if ((d1 <= d2 && d2 <= d3) || (d1 <= d4 && d4 <= d3)) {
        alert("CLASH");
        break;
      }
    }

    setAllEvents([...allEvents, newEvent]);
  }

  function handleDeleteEvent() {
    if (selectedEventId !== null) {
      const updatedEvents = allEvents.filter(
        (event) => event.id !== selectedEventId
      );
      setAllEvents(updatedEvents);
      setSelectedEventId(null);
    }
  }

  return (
    <div className="h-full">
      <h2 className="text-2xl font-bold flex justify-center">Add New Event</h2>
      <div className="flex gap-x-2 justify-center py-2">
        <input
          type="text"
          placeholder="Add Title"
          className="border border-md border-black pl-2"
          style={{ width: "20%", marginRight: "10px" }}
          value={newEvent.title}
          onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
        />
        <DatePicker
          placeholderText="Start Date"
          className="border border-black pl-2"
          style={{ marginRight: "10px" }}
          selected={newEvent.start}
          onChange={(start) => setNewEvent({ ...newEvent, start })}
        />
        <DatePicker
          placeholderText="End Date"
          className="border border-black pl-2"
          selected={newEvent.end}
          onChange={(end) => setNewEvent({ ...newEvent, end })}
        />
        <button
          style={{ marginTop: "10px" }}
          className="border border-slate-950 bg-green-400"
          onClick={handleAddEvent}
        >
          Add Event
        </button>
      </div>
      <div className="flex px-2">
        <EventListSidebar events={allEvents} />
        <div className="calendar-container">
          <Calendar
            localizer={localizer}
            events={allEvents}
            startAccessor="start"
            endAccessor="end"
            style={{ height: 500, width: 1000, margin: "50px" }}
            onSelectEvent={(event) => {
              const confirmDelete = window.confirm(
                `Do you want to delete the event: ${event.title}?`
              );
              if (confirmDelete) {
                setSelectedEventId(event.id);
                handleDeleteEvent();
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default Calendary;
