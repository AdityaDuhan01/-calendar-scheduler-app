import { createSlice, nanoid } from "@reduxjs/toolkit";

// Normalized state: entities keyed by id, ids array for order.
// Each post carries a `date` (YYYY-MM-DD) so it can be placed on the calendar.
const initialState = {
  entities: {},
  ids: [],
};

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    postAdded: {
      reducer(state, action) {
        const post = action.payload;
        state.entities[post.id] = post;
        state.ids.push(post.id);
      },
      prepare({ title, platform, date }) {
        return {
          payload: { id: nanoid(), title, platform, date },
        };
      },
    },
    postUpdated(state, action) {
      const { id, title, platform, date } = action.payload;
      const existing = state.entities[id];
      if (existing) {
        if (title !== undefined) existing.title = title;
        if (platform !== undefined) existing.platform = platform;
        if (date !== undefined) existing.date = date;
      }
    },
    // Separate, explicit action for drag-and-drop reschedule — same
    // underlying update as postUpdated, but named for what it represents
    // in the UI/testing (rescheduling vs editing content).
    postRescheduled(state, action) {
      const { id, date } = action.payload;
      const existing = state.entities[id];
      if (existing) existing.date = date;
    },
    postDeleted(state, action) {
      const id = action.payload;
      delete state.entities[id];
      state.ids = state.ids.filter((existingId) => existingId !== id);
    },
  },
});

export const { postAdded, postUpdated, postRescheduled, postDeleted } =
  postsSlice.actions;
export default postsSlice.reducer;
