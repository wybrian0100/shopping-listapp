/**
 * UI Module
 * DOM 업데이트와 렌더링을 담당합니다.
 */
const UI = {
    elements: {},
    currentFilter: 'all',

    /**
     * DOM 요소를 초기화합니다.
     */
    init() {
        this.elements = {
            itemInput: document.getElementById('itemInput'),
            shoppingList: document.getElementById('shoppingList'),
            totalCount: document.getElementById('totalCount'),
            completedCount: document.getElementById('completedCount'),
            remainingCount: document.getElementById('remainingCount'),
            filterBtns: document.querySelectorAll('.filter-btn')
        };
    },

    /**
     * 쇼핑 리스트를 렌더링합니다.
     * @param {Array} items - 렌더링할 아이템 배열
     */
    renderList(items) {
        this.elements.shoppingList.innerHTML = '';

        items.forEach(item => {
            const li = this.createItemElement(item);
            this.elements.shoppingList.appendChild(li);
        });

        this.applyFilter();
    },

    /**
     * 아이템 DOM 요소를 생성합니다.
     * @param {Object} item - 아이템 객체
     * @returns {HTMLElement} 생성된 li 요소
     */
    createItemElement(item) {
        const li = document.createElement('li');
        li.className = `shopping-item ${item.completed ? 'completed' : ''}`;
        li.dataset.id = item.id;

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'checkbox';
        checkbox.checked = item.completed;
        checkbox.addEventListener('change', () => {
            App.toggleItem(item.id);
        });

        const text = document.createElement('span');
        text.className = 'item-text';
        text.textContent = item.text;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '삭제';
        deleteBtn.addEventListener('click', () => {
            App.deleteItem(item.id);
        });

        li.appendChild(checkbox);
        li.appendChild(text);
        li.appendChild(deleteBtn);

        return li;
    },

    /**
     * 통계를 업데이트합니다.
     * @param {Object} stats - 통계 객체
     */
    updateStats(stats) {
        this.elements.totalCount.textContent = stats.total;
        this.elements.completedCount.textContent = stats.completed;
        this.elements.remainingCount.textContent = stats.remaining;
    },

    /**
     * 입력 필드를 초기화합니다.
     */
    clearInput() {
        this.elements.itemInput.value = '';
        this.elements.itemInput.focus();
    },

    /**
     * 입력 필드의 값을 가져옵니다.
     * @returns {string} 입력된 텍스트
     */
    getInputValue() {
        return this.elements.itemInput.value.trim();
    },

    /**
     * 현재 필터를 설정합니다.
     * @param {string} filter - 필터 타입 ('all', 'active', 'completed')
     */
    setFilter(filter) {
        this.currentFilter = filter;

        this.elements.filterBtns.forEach(btn => {
            if (btn.dataset.filter === filter) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        this.applyFilter();
    },

    /**
     * 현재 필터를 적용합니다.
     */
    applyFilter() {
        const items = document.querySelectorAll('.shopping-item');

        items.forEach(item => {
            const isCompleted = item.classList.contains('completed');

            if (this.currentFilter === 'all') {
                item.classList.remove('hidden');
            } else if (this.currentFilter === 'active') {
                if (isCompleted) {
                    item.classList.add('hidden');
                } else {
                    item.classList.remove('hidden');
                }
            } else if (this.currentFilter === 'completed') {
                if (isCompleted) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            }
        });
    },

    /**
     * 에러 메시지를 표시합니다.
     * @param {string} message - 에러 메시지
     */
    showError(message) {
        alert(message);
    }
};