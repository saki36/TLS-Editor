// Entry point. Ship data never leaves the browser (spec §10).
const c = document.getElementById('grid');
const fit = () => { c.width = c.clientWidth; c.height = c.clientHeight; };
addEventListener('resize', fit); fit();
