const VARIANTS = {
  couple: {
    id: "couple",
    kicker: "WITH JOY IN OUR HEARTS",
    prelude: "We’re getting engaged",
    message: "With happy hearts, we invite you to celebrate our engagement.\nJoin us for an evening of love, laughter, and the beginning\nof our forever.",
    kannadaHeading: "ನಮ್ಮ ನಿಶ್ಚಿತಾರ್ಥಕ್ಕೆ ಆತ್ಮೀಯ ಆಹ್ವಾನ",
    kannadaMessage: "ನಮ್ಮ ಬದುಕಿನ ಹೊಸ ಅಧ್ಯಾಯದ ಆರಂಭವನ್ನು ನಿಮ್ಮೊಂದಿಗೆ\nಸಂಭ್ರಮಿಸಲು ಬಯಸುತ್ತೇವೆ. ನಮ್ಮ ನಿಶ್ಚಿತಾರ್ಥ ಸಮಾರಂಭಕ್ಕೆ\nಆಗಮಿಸಿ, ನಿಮ್ಮ ಪ್ರೀತಿ ಮತ್ತು ಆಶೀರ್ವಾದದಿಂದ ಈ ಸಂಜೆಯನ್ನು ವಿಶೇಷವಾಗಿಸಿ.",
    signature: "With love, Likith & Ruthu",
  },
  groom: {
    id: "groom",
    kicker: "WITH LOVE, PADMA INVITES YOU",
    prelude: "To celebrate the engagement of",
    message: "With a heart full of joy, Padma warmly invites you\nto the engagement of her son, Likith, with Ruthu.\nJoin us for an evening of love, laughter, and new beginnings.",
    kannadaHeading: "ನಿಶ್ಚಿತಾರ್ಥ ಸಮಾರಂಭಕ್ಕೆ ಆತ್ಮೀಯ ಆಹ್ವಾನ",
    kannadaMessage: "ಪದ್ಮಾ ಅವರು ತಮ್ಮ ಪುತ್ರ ಲಿಖಿತ್ ಮತ್ತು ಋತು ಅವರ\nನಿಶ್ಚಿತಾರ್ಥ ಸಮಾರಂಭಕ್ಕೆ ನಿಮ್ಮನ್ನು ಆತ್ಮೀಯವಾಗಿ ಆಹ್ವಾನಿಸುತ್ತಾರೆ.\nನಿಮ್ಮ ಆಗಮನ, ಪ್ರೀತಿ ಮತ್ತು ಆಶೀರ್ವಾದದಿಂದ ಈ ಸಂಜೆಯನ್ನು ವಿಶೇಷವಾಗಿಸಿ.",
    signature: "With love, Padma",
  },
  bride: {
    id: "bride",
    kicker: "WITH LOVE, R ARCHANA & R PRASANNA KUMAR INVITE YOU",
    prelude: "To celebrate the engagement of",
    message: "With joyful hearts, we warmly invite you\nto the engagement of our daughter, Ruthu with Likith.\nJoin us for an evening of love, laughter, and new beginnings.",
    kannadaHeading: "ನಿಶ್ಚಿತಾರ್ಥ ಸಮಾರಂಭಕ್ಕೆ ಆತ್ಮೀಯ ಆಹ್ವಾನ",
    kannadaMessage: "ಸಂತೋಷ ತುಂಬಿದ ಹೃದಯಗಳಿಂದ, ನಮ್ಮ ಪುತ್ರಿ ಋತು ಮತ್ತು ಲಿಖಿತ್ ಅವರ\nನಿಶ್ಚಿತಾರ್ಥ ಸಮಾರಂಭಕ್ಕೆ ನಿಮ್ಮನ್ನು ಆತ್ಮೀಯವಾಗಿ ಆಹ್ವಾನಿಸುತ್ತೇವೆ.\nಪ್ರೀತಿ, ನಗು ಮತ್ತು ಹೊಸ ಆರಂಭಗಳಿಂದ ತುಂಬಿದ ಈ ಸಂಜೆಯಲ್ಲಿ ನಮ್ಮೊಂದಿಗೆ ಜೊತೆಯಾಗಿ.",
    signature: "With love, R Archana & R Prasanna Kumar & Rishi R",
  },
};

export function invitationVariant(search = "") {
  const from = new URLSearchParams(search).get("from")?.trim().toLowerCase();
  return VARIANTS[Object.hasOwn(VARIANTS, from) ? from : "couple"];
}
