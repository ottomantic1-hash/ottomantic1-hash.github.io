const filters = document.querySelectorAll('nav button');
const styles = document.querySelectorAll('.gallery button');
const detail = document.querySelector('dialog');

const tags = document.querySelectorAll('#tag-list button');
const expand = document.querySelector('.expand');
const list = document.querySelector('#tag-list');
const result = document.querySelector('.result');

function showStyles(category, selected = null) {
  for (const tab of filters) tab.setAttribute('aria-pressed', tab.textContent === category);
  for (const tag of tags) tag.setAttribute('aria-pressed', tag === selected);
  const key = selected ? selected.dataset.key : category;
  let count = 0;
  for (const style of styles) {
    const words = [...style.dataset.tags.split(' '), ...style.dataset.keywords.split(' ')];
    style.hidden = key !== '전체' && !words.includes(key);
    if (!style.hidden) count++;
  }
  result.textContent = (selected?.textContent || category) + ' · ' + count + '장';
  layoutTags();
}

function layoutTags() {
  const open = expand.getAttribute('aria-expanded') === 'true';
  for (const tag of tags) tag.hidden = false;
  const first = Math.min(...[...tags].map(tag => tag.offsetTop));
  const overflow = [...tags].filter(tag => tag.offsetTop - first >= 2 * tags[0].offsetHeight);
  expand.hidden = !overflow.length;
  if (!open) for (const tag of overflow) tag.hidden = true;
}

expand.onclick = () => {
  const open = expand.getAttribute('aria-expanded') !== 'true';
  expand.setAttribute('aria-expanded', open);
  expand.textContent = open ? '접기 −' : '더보기 ＋';
  layoutTags();
};
for (const filter of filters) filter.onclick = () => showStyles(filter.textContent);
for (const tag of tags) {
  tag.onclick = () => {
    const selected = tag.getAttribute('aria-pressed') !== 'true';
    showStyles(selected ? null : '전체', selected ? tag : null);
  };
}
layoutTags();
window.addEventListener('resize', layoutTags);
document.fonts.ready.then(layoutTags);

for (const style of styles) {
  style.onclick = () => {
    const photo = style.querySelector('img');
    detail.querySelector('img').src = photo.src;
    detail.querySelector('h2').textContent = style.querySelector('b').textContent;
    detail.querySelector('p').textContent = photo.alt;
    detail.querySelector("img").alt = photo.alt;
    detail.querySelector(".save").href = photo.src;
    detail.querySelector(".tip").textContent = style.dataset.tags.includes("디자인펌")
      ? "이 사진을 저장해 방문 때 보여주세요. 다운펌도 디자인펌 메뉴로 예약해 주세요."
      : "이 사진을 저장해 방문 때 보여주세요. 옆머리가 뜨는 방향을 보고 길이와 라인을 함께 정해요.";
    detail.showModal();
  };
}

const dock = document.querySelector('.dock');
const primary = document.querySelector('.hero .book');
const visit = document.querySelector('#visit');
function updateDock() {
  dock.hidden = primary.getBoundingClientRect().bottom > 0 ||
    visit.getBoundingClientRect().top <= window.innerHeight;
}
new IntersectionObserver(updateDock).observe(primary);
new IntersectionObserver(updateDock).observe(visit);
updateDock();
