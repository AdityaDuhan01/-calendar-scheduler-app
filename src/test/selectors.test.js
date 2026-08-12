import { describe, it, expect } from "vitest";
import {
  selectAllPosts,
  selectCalendarEvents,
  selectPostCountByDate,
} from "../features/posts/selectors";

function makeState(posts) {
  const entities = {};
  const ids = [];
  for (const post of posts) {
    entities[post.id] = post;
    ids.push(post.id);
  }
  return { posts: { entities, ids } };
}

describe("posts selectors", () => {
  const state = makeState([
    { id: "1", title: "A", platform: "Twitter", date: "2026-08-20" },
    { id: "2", title: "B", platform: "LinkedIn", date: "2026-08-20" },
    { id: "3", title: "C", platform: "Instagram", date: "2026-08-21" },
  ]);

  it("selectAllPosts returns posts as an array", () => {
    expect(selectAllPosts(state)).toHaveLength(3);
  });

  it("selectCalendarEvents maps posts to FullCalendar event shape", () => {
    const events = selectCalendarEvents(state);
    expect(events[0]).toMatchObject({
      id: "1",
      title: "A (Twitter)",
      start: "2026-08-20",
      allDay: true,
    });
  });

  it("selectCalendarEvents returns the same reference on repeated calls with unchanged state (memoization)", () => {
    const first = selectCalendarEvents(state);
    const second = selectCalendarEvents(state);
    expect(first).toBe(second);
  });

  it("selectPostCountByDate groups posts correctly by date", () => {
    const counts = selectPostCountByDate(state);
    expect(counts["2026-08-20"]).toBe(2);
    expect(counts["2026-08-21"]).toBe(1);
  });
});
