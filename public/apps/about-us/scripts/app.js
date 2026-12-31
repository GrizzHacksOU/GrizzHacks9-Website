let selectedId = PAGES[0].id;

const list = document.querySelector('.hm-list');
const pageTitle = document.getElementById('page-title');
const pageBody = document.getElementById('page-body');

function renderList() {
  list.innerHTML = '';
  PAGES.forEach(function (p) {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.className = p.id === selectedId ? 'hm-item active' : 'hm-item';
    button.textContent = p.title;
    button.addEventListener('click', function () {
      selectedId = p.id;
      render();
    });
    li.append(button);
    list.append(li);
  });
}

function renderPage() {
  const selected = PAGES.find(function (p) { return p.id === selectedId; }) || PAGES[0];
  pageTitle.textContent = selected.title;

  pageBody.innerHTML = '';
  selected.body.forEach(function (line) {
    const p = document.createElement('p');
    p.textContent = line;
    pageBody.append(p);
  });

  (selected.links || []).forEach(function (link) {
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.textContent = link.label;
    a.href = link.url;
    a.target = '_blank';
    a.rel = 'noopener';
    p.append(a);
    pageBody.append(p);
  });
}

function render() {
  renderList();
  renderPage();
}

render();
