import { useState, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import Calendar from "./components/Calendar";
import PostForm from "./components/PostForm";
import PostSummary from "./components/PostSummary";
import { postAdded, postUpdated, postDeleted } from "./features/posts/postsSlice";
import { selectPostCountByDate } from "./features/posts/selectors";
import "./App.css";

export default function App() {
  const dispatch = useDispatch();
  const counts = useSelector(selectPostCountByDate);

  // formState: null (closed), { mode: 'add', initial: { date } },
  // or { mode: 'edit', initial: post }
  const [formState, setFormState] = useState(null);

  const openAddForm = useCallback((date) => {
    setFormState({ mode: "add", initial: { date } });
  }, []);

  const openEditForm = useCallback((post) => {
    setFormState({ mode: "edit", initial: post });
  }, []);

  function closeForm() {
    setFormState(null);
  }

  function handleSave(data) {
    if (formState.mode === "edit") {
      dispatch(postUpdated(data));
    } else {
      dispatch(postAdded(data));
    }
    closeForm();
  }

  function handleDelete(id) {
    dispatch(postDeleted(id));
    closeForm();
  }

  return (
    <div className="app">
      <header>
        <h1>Post Scheduler Calendar</h1>
        <p className="subtitle">
          Click a date to schedule a post. Click a post to edit it. Drag a
          post to reschedule it.
        </p>
      </header>

      <main>
        <section className="calendar-section">
          <Calendar onDateClick={openAddForm} onEventClick={openEditForm} />
        </section>

        <aside className="sidebar">
          <PostSummary counts={counts} />
          <PostForm
            mode={formState?.mode}
            initial={formState?.initial}
            onSave={handleSave}
            onDelete={handleDelete}
            onClose={closeForm}
          />
        </aside>
      </main>
    </div>
  );
}
