const data = {};
let currentCategory = null;

const categoryInput = document.getElementById('categoryInput');
const itemInput = document.getElementById('itemInput');
const categoryList = document.getElementById('categoryList');
const currentCategoryTitle = document.getElementById('currentCategory');
const itemList = document.getElementById('itemList');
const output = document.getElementById('output');

categoryInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') addCategory();
});

itemInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') addItem();
});

function addCategory() {
  const name = categoryInput.value.trim();
  if (!name || data[name]) return;
  data[name] = {};
  renderCategories();
  categoryInput.value = '';
}

function deleteCategory(name) {
  if (confirm(`'${name}' 카테고리를 삭제하시겠습니까?`)) {
    delete data[name];
    if (currentCategory === name) {
      currentCategory = null;
      itemInput.disabled = true;
      currentCategoryTitle.innerText = "카테고리를 선택해주세요";
    }
    renderCategories();
    renderItems();
  }
}

function selectCategory(name) {
  currentCategory = name;
  currentCategoryTitle.innerText = `[ ${name} ] 항목 관리`;
  itemInput.disabled = false;
  renderItems();
}

function addItem() {
  const name = itemInput.value.trim();
  if (!name || !currentCategory || data[currentCategory][name]) return;
  data[currentCategory][name] = 0;
  itemInput.value = '';
  renderItems();
}

function renderCategories() {
  categoryList.innerHTML = '';
  Object.keys(data).forEach(cat => {
    const btn = document.createElement('div');
    btn.className = 'category-btn';
    btn.innerHTML = `
      <span onclick="selectCategory('${cat}')">${cat}</span>
      <button class="delete-category" onclick="deleteCategory('${cat}')">삭제</button>
    `;
    categoryList.appendChild(btn);
  });
}

function renderItems() {
  itemList.innerHTML = '';
  if (!currentCategory) return;
  Object.entries(data[currentCategory]).forEach(([name, count]) => {
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `
      <div class="item-name">${name}</div>
      <div class="item-controls">
        <div class="middle-controls">
          <button onclick="changeCount('${name}', -1)">-</button>
          <span>${count}</span>
          <button onclick="changeCount('${name}', 1)">+</button>
        </div>
        <button style="background:#e74c3c;color:white" onclick="deleteItem('${name}')">삭제</button>
      </div>
    `;
    itemList.appendChild(div);
  });
}

function changeCount(name, delta) {
  const value = data[currentCategory][name] + delta;
  if (value < 0) return;
  data[currentCategory][name] = value;
  renderItems();
}

function deleteItem(name) {
  delete data[currentCategory][name];
  renderItems();
}

function showSummary() {
  let result = '';
  Object.entries(data).forEach(([cat, items]) => {
    result += `(${cat}):\n`;
    Object.entries(items).forEach(([name, count]) => {
      if (count > 0) result += `${name}: ${count}\n`;
    });
    result += `\n`;
  });

  const summary = result.trim() || '선택된 항목이 없습니다.';
  output.innerText = summary;
  alert(summary);  // 팝업 표시
}
