document.documentElement.classList.add('js');
// safety net: never leave the page covered by the tide if main.js fails to load
setTimeout(function () { document.documentElement.classList.add('ready'); }, 2500);
