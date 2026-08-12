import { describe, it, expect } from "vitest";
import reducer, {
  postAdded,
  postUpdated,
  postRescheduled,
  postDeleted,
} from "../features/posts/postsSlice";

describe("postsSlice reducer", () => {
  const emptyState = { entities: {}, ids: [] };

  it("adds a post with a generated id", () => {
    const state = reducer(
      emptyState,
      postAdded({ title: "Launch post", platform: "Twitter", date: "2026-08-20" })
    );
    expect(state.ids).toHaveLength(1);
    const id = state.ids[0];
    expect(state.entities[id]).toMatchObject({
      title: "Launch post",
      platform: "Twitter",
      date: "2026-08-20",
    });
  });

  it("updates an existing post's fields", () => {
    let state = reducer(
      emptyState,
      postAdded({ title: "Draft", platform: "LinkedIn", date: "2026-08-21" })
    );
    const id = state.ids[0];
    state = reducer(state, postUpdated({ id, title: "Final draft" }));
    expect(state.entities[id].title).toBe("Final draft");
    // untouched fields remain
    expect(state.entities[id].platform).toBe("LinkedIn");
  });

  it("reschedules a post's date via drag-and-drop action", () => {
    let state = reducer(
      emptyState,
      postAdded({ title: "Promo", platform: "Instagram", date: "2026-08-22" })
    );
    const id = state.ids[0];
    state = reducer(state, postRescheduled({ id, date: "2026-08-25" }));
    expect(state.entities[id].date).toBe("2026-08-25");
  });

  it("deletes a post and removes it from ids", () => {
    let state = reducer(
      emptyState,
      postAdded({ title: "Temp", platform: "Twitter", date: "2026-08-23" })
    );
    const id = state.ids[0];
    state = reducer(state, postDeleted(id));
    expect(state.ids).toHaveLength(0);
    expect(state.entities[id]).toBeUndefined();
  });
});
