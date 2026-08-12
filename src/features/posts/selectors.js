import { createSelector } from "@reduxjs/toolkit";

export const selectPostsState = (state) => state.posts;

export const selectAllPosts = createSelector([selectPostsState], (postsState) =>
  postsState.ids.map((id) => postsState.entities[id])
);

// Derived state: FullCalendar needs events shaped as { id, title, start,
// allDay }. This is computed from posts rather than stored separately —
// storing it twice would risk the two copies drifting out of sync.
// createSelector caches the result so it's only recomputed when the
// underlying posts actually change.
export const selectCalendarEvents = createSelector([selectAllPosts], (posts) =>
  posts.map((post) => ({
    id: post.id,
    title: `${post.title} (${post.platform})`,
    start: post.date,
    allDay: true,
  }))
);

// Derived/grouped state: post count per date, e.g. for a small "busiest
// days" summary. Only recomputes when posts change.
export const selectPostCountByDate = createSelector([selectAllPosts], (posts) => {
  const counts = {};
  for (const post of posts) {
    counts[post.date] = (counts[post.date] || 0) + 1;
  }
  return counts;
});
