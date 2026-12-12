const printButton = document.querySelector('#print');
let previouslyClosed = [];
window.addEventListener('beforeprint', () => { previouslyClosed = [...document.querySelectorAll('details:not([open])')]; previouslyClosed.forEach(item => item.open = true); });
window.addEventListener('afterprint', () => { previouslyClosed.forEach(item => item.open = false); previouslyClosed = []; });
printButton.addEventListener('click', () => window.print());
