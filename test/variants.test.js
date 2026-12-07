import test from "node:test";
import assert from "node:assert/strict";
import { invitationVariant } from "../public/variants.js";

test("missing and unknown inviter presets fall back to the original couple invitation", () => {
  const original = invitationVariant("?from=couple");
  for (const search of ["", "?from=", "?from=unknown", "?from=__proto__", "?from=constructor", "?from=%3Cimg%20src%3Dx%3E"]) {
    assert.deepEqual(invitationVariant(search), original);
  }
});

test("groom preset invites on behalf of his mother in both language blocks", () => {
  const variant = invitationVariant("?from=groom");
  assert.equal(variant.id, "groom");
  assert.match(variant.message, /Padma warmly invites you[\s\S]*her son, Likith, with Ruthu/);
  assert.match(variant.kannadaMessage, /ಪದ್ಮಾ/);
  assert.match(variant.kannadaMessage, /ಪುತ್ರ /);
  assert.ok(!variant.message.includes("Archana"));
});

test("bride preset uses first-person daughter copy and retains both parents as hosts", () => {
  const variant = invitationVariant("?from=bride");
  assert.equal(variant.id, "bride");
  assert.match(variant.message, /With joyful hearts, we warmly invite you[\s\S]*our daughter, Ruthu with Likith/);
  assert.match(variant.kannadaMessage, /ನಮ್ಮ ಪುತ್ರಿ ಋತು.*ಲಿಖಿತ್[\s\S]*ಆಹ್ವಾನಿಸುತ್ತೇವೆ/);
  for (const field of ["kicker", "signature"]) {
    assert.match(variant[field], /R ARCHANA & R PRASANNA KUMAR/i);
  }
  assert.ok(!variant.message.includes("Padma"));
});

test("presets accept normalised keys but never use arbitrary query text as invitation copy", () => {
  assert.deepEqual(
    invitationVariant("?from=%20GROOM%20&name=Someone%20Else&color=red"),
    invitationVariant("?from=groom"),
  );
});
