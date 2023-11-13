import { format } from "date-fns";
const EventListSidebar = ({ events }) => {
  return (
    <div className="border-2 bg-yellow-100 border-emerald-800 p-2">
      <h2 className="text-2xl font-bold">Lista de eventos</h2>
      <ul className="py-2">
        {events.map((event) => (
          <li key={event.id} className="pt-1 italic"><p className="font-bold">{event.id}</p> <p className="text-lg font-bold">{event.title}</p> ({format(event.start, 'MMMM dd, yyyy HH:mm')})</li>
        ))}
      </ul>
    </div>
  );
};

export default EventListSidebar;
