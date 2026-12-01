/* HOVER EFFECT */

function addHoverChange(elements, hoverTexts) {
  const original = Array.from(elements).map(el => el.textContent);
  elements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        elements.forEach((e, i) => e.textContent = hoverTexts[i] || e.textContent);
      });
      el.addEventListener('mouseleave', () => {
        elements.forEach((e, i) => e.textContent = original[i]);
      });
  });
}

/* DEFINE HOVER ELEMENTS */

const door2e = Array.from(document.getElementsByClassName("door2"));
const door3e = Array.from(document.getElementsByClassName("door3"));
const doorOpent = [
  "_",
"/ | \\",
"|*| |",
"|,'_|",
];

const socialIgEl = Array.from(document.getElementsByClassName("social-ig"));
const socialIgTx = [
  "",
  "",
  '',
  ""
];

const socialTwEl = Array.from(document.getElementsByClassName("social-tw"));
const socialTwTx = [
  '',
  "",
  "",
  ""
];

const socialMdEl = Array.from(document.getElementsByClassName("social-md"));
const socialMdTx = [
  "",
  '',
  "",
  ''
];

const socialBsEl = Array.from(document.getElementsByClassName("social-bs"));
const socialBsTx = [
  '',
  "",
  "",
  ""
];

const socialDcEl = Array.from(document.getElementsByClassName("social-dc"));
const socialDcTx = [
  "",
  "",
  "",
  ""
];

const tarotEl = Array.from(document.getElementsByClassName("tarot"));
const tarotTx = [
"",
"",
"",
"",
"",
"",
"",
"",
"",
"",
 " ",
 "",
  ""
];

/* RUN FUNCTIONS */

addHoverChange(door2e, doorOpent);
addHoverChange(door3e, doorOpent);
addHoverChange(socialIgEl, socialIgTx);
addHoverChange(socialTwEl, socialTwTx);
addHoverChange(socialMdEl, socialMdTx);
addHoverChange(socialBsEl, socialBsTx);
addHoverChange(socialDcEl, socialDcTx);
addHoverChange(tarotEl, tarotTx);

