const filters = document.querySelectorAll('nav button');
const styles = document.querySelectorAll('.gallery button');
const detail = document.querySelector('dialog');

for (const filter of filters) {
  filter.onclick = () => {
    const category = filter.textContent;
    for (const tab of filters) tab.setAttribute('aria-pressed', tab === filter);
    for (const style of styles) {
      style.hidden = category !== '전체' && !style.dataset.tags.split(' ').includes(category);
    }
  };
}

for (const style of styles) {
  style.onclick = () => {
    const photo = style.querySelector('img');
    detail.querySelector('img').src = photo.src;
    detail.querySelector('h2').textContent = style.querySelector('b').textContent;
    detail.querySelector('p').textContent = photo.alt;
    detail.showModal();
  };
}
