import test from "node:test";
import assert from "node:assert/strict";
import { invitationLanguage, invitationText, languageSearch } from "../public/languages.js";
import { invitationVariant } from "../public/variants.js";

test("language defaults follow the inviting family, with safe fallback", () => {
  assert.equal(invitationLanguage(""), "en");
  assert.equal(invitationLanguage("?from=couple"), "en");
  assert.equal(invitationLanguage("?from=groom"), "te");
  assert.equal(invitationLanguage("?from=bride"), "kn");
  assert.equal(invitationLanguage("?from=%20GROOM%20"), "te");
  assert.equal(invitationLanguage("?from=unknown"), "en");
  for (const lang of ["", "unknown", "__proto__", "constructor", "<img src=x>"]) {
    assert.equal(invitationLanguage(`?from=groom&lang=${encodeURIComponent(lang)}`), "te");
  }
});

test("explicit language choices override every inviter default and survive shared URLs", () => {
  for (const from of ["couple", "groom", "bride"]) {
    for (const language of ["en", "kn", "te"]) {
      const original = `?from=${from}&campaign=family&lang=kn`;
      const search = languageSearch(original, language);
      assert.equal(invitationLanguage(search), language);
      assert.equal(new URLSearchParams(search).get("from"), from);
      assert.equal(new URLSearchParams(search).get("campaign"), "family");
    }
  }
  assert.equal(new URLSearchParams(languageSearch("?from=groom", "en")).get("lang"), "en");
  assert.equal(new URLSearchParams(languageSearch("?from=groom&lang=en", "te")).has("lang"), false);
  assert.throws(() => languageSearch("?from=bride", "unknown"), RangeError);
});

test("translated invitations preserve each inviter and the son or daughter relationship", () => {
  const groom = invitationVariant("?from=groom");
  const bride = invitationVariant("?from=bride");
  assert.equal(invitationText("en", groom).message, groom.message);
  assert.equal(invitationText("kn", bride).message, bride.kannadaMessage);
  assert.match(invitationText("te", groom).message, /కుమారుడు లిఖిత్.*ఋతు[\s\S]*పద్మ/);
  assert.match(invitationText("te", bride).message, /మా కుమార్తె ఋతు.*లిఖిత్[\s\S]*ఆహ్వానిస్తున్నాము/);
  const parents = {
    en: "R Archana & R Prasanna Kumar",
    kn: "ಆರ್. ಅರ್ಚನಾ ಮತ್ತು ಆರ್. ಪ್ರಸನ್ನ ಕುಮಾರ್",
    te: "ఆర్. అర్చన మరియు ఆర్. ప్రసన్న కుమార్",
  };
  for (const language of ["en", "kn", "te"]) {
    const text = invitationText(language, bride);
    for (const field of ["kicker", "signature"]) {
      assert.ok(text[field].toLowerCase().includes(parents[language].toLowerCase()));
    }
  }
  assert.ok(!invitationText("te", groom).message.includes("Archana"));
});

test("native invitations localize couple and host names while keeping initials in the hero only", () => {
  for (const language of ["kn", "te"]) {
    for (const from of ["couple", "groom", "bride"]) {
      const text = invitationText(language, invitationVariant(`?from=${from}`));
      for (const field of ["pageTitle", "heroLikith", "heroRuthu", "likith", "ruthu", "kicker", "message", "signature"]) {
        assert.doesNotMatch(text[field], /\b(?:Likith|Ruthu|Padma|Archana|Prasanna|Rishi)\b/);
      }
      assert.ok(text.heroLikith.startsWith(text.likith + " "));
      assert.ok(text.heroRuthu.startsWith(text.ruthu + " "));
      assert.ok(!text.message.includes(text.heroLikith) && !text.signature.includes(text.heroLikith));
      assert.ok(!text.message.includes(text.heroRuthu) && !text.signature.includes(text.heroRuthu));
    }
  }
});

test("native invitations render the entire venue in their script, including the apartment name", () => {
  for (const [language, script] of [["kn", /\p{Script=Kannada}/u], ["te", /\p{Script=Telugu}/u]]) {
    for (const from of ["couple", "groom", "bride"]) {
      const { venue } = invitationText(language, invitationVariant(`?from=${from}`));
      assert.doesNotMatch(venue, /[a-z]/i);
      assert.match(venue, script);
    }
  }
});

test("every invitation language and inviter omits the street number from its address", () => {
  for (const language of ["en", "kn", "te"]) {
    for (const from of ["couple", "groom", "bride"]) {
      const { address } = invitationText(language, invitationVariant(`?from=${from}`));
      assert.doesNotMatch(address, /8\/2/);
    }
  }
});

test("the additional bride-side signer appears only in that family's localized sign-off", () => {
  const signers = { en: "Rishi R", kn: "ಋಷಿ ಆರ್", te: "ఋషి ఆర్" };
  for (const [language, signer] of Object.entries(signers)) {
    for (const from of ["couple", "groom", "bride"]) {
      const text = invitationText(language, invitationVariant(`?from=${from}`));
      assert.equal(text.signature.endsWith(signer), from === "bride");
      assert.ok(!text.kicker.includes(signer));
      assert.ok(!text.message.includes(signer));
    }
  }
});
