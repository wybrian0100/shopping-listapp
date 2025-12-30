/**
 * App Module
 * 메인 컨트롤러: Storage와 UI 모듈을 조율합니다.
 */
const App = {
    /**
     * 애플리케이션을 초기화합니다.
     */
    init() {
        UI.init();
        this.setupEventListeners();
        this.render();
    },

    /**
     * 이벤트 리스너를 설정합니다.
     */
    setupEventListeners() {
        const addBtn = document.getElementById('addBtn');
        const itemInput = document.getElementById('itemInput');
        const clearCompletedBtn = document.getElementById('clearCompletedBtn');
        const clearAllBtn = document.getElementById('clearAllBtn');
        const filterBtns = document.querySelectorAll('.filter-btn');

        // 추가 버튼 클릭
        addBtn.addEventListener('click', () => {
            this.addItem();
        });

        // Enter 키로 추가
        itemInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addItem();
            }
        });

        // 완료된 항목 삭제
        clearCompletedBtn.addEventListener('click', () => {
            this.clearCompleted();
        });

        // 전체 삭제
        clearAllBtn.addEventListener('click', () => {
            this.clearAll();
        });

        // 필터 버튼
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                UI.setFilter(btn.dataset.filter);
            });
        });
    },

    /**
     * 새 아이템을 추가합니다.
     */
    addItem() {
        const text = UI.getInputValue();

        if (!text) {
            UI.showError('아이템을 입력해주세요.');
            return;
        }

        Storage.addItem(text);
        UI.clearInput();
        this.render();
    },

    /**
     * 아이템을 삭제합니다.
     * @param {number} id - 삭제할 아이템 ID
     */
    deleteItem(id) {
        if (confirm('이 아이템을 삭제하시겠습니까?')) {
            Storage.deleteItem(id);
            this.render();
        }
    },

    /**
     * 아이템의 완료 상태를 토글합니다.
     * @param {number} id - 토글할 아이템 ID
     */
    toggleItem(id) {
        Storage.toggleItem(id);
        this.render();
    },

    /**
     * 완료된 모든 아이템을 삭제합니다.
     */
    clearCompleted() {
        const stats = Storage.getStats();
        if (stats.completed === 0) {
            UI.showError('완료된 아이템이 없습니다.');
            return;
        }

        if (confirm(`완료된 ${stats.completed}개의 아이템을 삭제하시겠습니까?`)) {
            Storage.clearCompleted();
            this.render();
        }
    },

    /**
     * 모든 아이템을 삭제합니다.
     */
    clearAll() {
        const stats = Storage.getStats();
        if (stats.total === 0) {
            UI.showError('삭제할 아이템이 없습니다.');
            return;
        }

        if (confirm(`모든 ${stats.total}개의 아이템을 삭제하시겠습니까?`)) {
            Storage.clearAll();
            this.render();
        }
    },

    /**
     * UI를 렌더링합니다.
     */
    render() {
        const items = Storage.loadItems();
        const stats = Storage.getStats();

        UI.renderList(items);
        UI.updateStats(stats);
    }
};

// DOM이 로드되면 애플리케이션 초기화
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});