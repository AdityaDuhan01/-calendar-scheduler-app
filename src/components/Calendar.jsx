import { useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { selectCalendarEvents, selectAllPosts } from "../features/posts/selectors";
import { postRescheduled } from "../features/posts/postsSlice";

// allowedRoles-style prop contract: parent owns which post is being
// edited; this component only reports clicks/drags upward.
export default function Calendar({ onDateClick, onEventClick }) {
  const dispatch = useDispatch();
  const events = useSelector(selectCalendarEvents);
  const posts = useSelector(selectAllPosts);

  // useCallback: these handlers are passed as props into FullCalendar.
  // Without stable references, FullCalendar treats them as "changed"
  // on every parent re-render and redoes internal wiring unnecessarily.
  const handleDateClick = useCallback(
    (info) => onDateClick(info.dateStr),
    [onDateClick]
  );

  const handleEventClick = useCallback(
    (info) => {
      const post = posts.find((p) => p.id === info.event.id);
      if (post) onEventClick(post);
    },
    [posts, onEventClick]
  );

  // Drag-and-drop scheduling: moving an event on the calendar dispatches
  // a reschedule rather than a full edit.
  const handleEventDrop = useCallback(
    (info) => {
      const newDate = info.event.startStr;
      dispatch(postRescheduled({ id: info.event.id, date: newDate }));
    },
    [dispatch]
  );

  return (
    <FullCalendar
      plugins={[dayGridPlugin, interactionPlugin]}
      initialView="dayGridMonth"
      events={events}
      editable={true}
      dateClick={handleDateClick}
      eventClick={handleEventClick}
      eventDrop={handleEventDrop}
      height="auto"
    />
  );
}
