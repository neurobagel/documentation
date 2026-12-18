// Move the announcement banner into the sticky header so it stays visible while scrolling.
const announce = document.querySelector('[data-md-component="announce"]');
const header = document.querySelector('.md-header');
if (announce && header) header.prepend(announce);
