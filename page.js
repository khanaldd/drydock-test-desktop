const list = document.querySelector('ul'), form = document.querySelector('form');
const draw = notes => list.replaceChildren(...notes.map(n => Object.assign(document.createElement('li'), { textContent: n.text })));
notes.all().then(draw);
form.addEventListener('submit', async e => { e.preventDefault(); draw(await notes.add(form.elements[0].value)); form.reset(); });
