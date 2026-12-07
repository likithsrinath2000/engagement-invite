import test from "node:test";
import assert from "node:assert/strict";
import { BackgroundMusic } from "../public/music.js";

test("the soundtrack keeps scheduling past its loop without late or overlapping restarts", () => {
  const music = new BackgroundMusic();
  music.context = { state: "running", currentTime: 0 };
  music.wanted = true;
  music.loopStart = 0.08;
  const notes = [];
  music.playNote = (event, start) => {
    assert.ok(start >= music.context.currentTime, "Notes must not be scheduled in the past");
    notes.push({ note: event.note, start });
  };
  for (let tick = 0; tick < 650; tick++) {
    music.context.currentTime = tick / 10;
    music.schedule();
  }
  assert.ok(notes.some(({ start }) => start > 60), "The music must continue beyond its first loop");
  assert.ok(notes.every(({ start }, index) => index === 0 || start >= notes[index - 1].start));
  const first = notes[0];
  assert.ok(notes.some(({ note, start }) => note === first.note && start > 55 && start < 57));
});

test("pausing while audio is starting suspends it and cancels the pending start", async () => {
  const states = [];
  const music = new BackgroundMusic((playing) => states.push(playing));
  let resolveResume;
  let suspended = false;
  music.context = {
    state: "suspended",
    resume: () => new Promise((resolve) => { resolveResume = resolve; }),
    suspend: async () => { suspended = true; },
  };
  const starting = music.play();
  await music.pause();
  resolveResume();
  await starting;
  assert.equal(suspended, true);
  assert.equal(music.wanted, false);
  assert.equal(music.timer, null);
  assert.deepEqual(states, [false]);
});

test("a blocked audio start leaves music paused and can be retried", async () => {
  const states = [];
  const music = new BackgroundMusic((playing) => states.push(playing));
  let attempts = 0;
  music.context = {
    state: "suspended",
    resume: async () => {
      attempts++;
      throw new Error("Playback blocked");
    },
  };
  await music.play();
  assert.equal(music.wanted, false);
  assert.equal(music.timer, null);
  await music.toggle();
  assert.equal(attempts, 2);
  assert.deepEqual(states, [false, false]);
});
