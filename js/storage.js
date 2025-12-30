/**
 * Storage Module
 * LocalStorage를 사용하여 쇼핑 리스트 데이터를 저장하고 불러옵니다.
 */
const Storage = {
    STORAGE_KEY: 'shopping_list_items',

    /**
     * LocalStorage에서 모든 아이템을 불러옵니다.
     * @returns {Array} 쇼핑 아이템 배열
     */
    loadItems() {
        try {
            const data = localStorage.getItem(this.STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('아이템 불러오기 실패:', error);
            return [];
        }
    },

    /**
     * LocalStorage에 아이템을 저장합니다.
     * @param {Array} items - 저장할 아이템 배열
     */
    saveItems(items) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
        } catch (error) {
            console.error('아이템 저장 실패:', error);
        }
    },

    /**
     * 새 아이템을 생성합니다.
     * @param {string} text - 아이템 텍스트
     * @returns {Object} 새 아이템 객체
     */
    createItem(text) {
        return {
            id: Date.now(),
            text: text.trim(),
            completed: false,
            createdAt: new Date().toISOString()
        };
    },

    /**
     * 새 아이템을 추가합니다.
     * @param {string} text - 아이템 텍스트
     * @returns {Object} 추가된 아이템 객체
     */
    addItem(text) {
        const items = this.loadItems();
        const newItem = this.createItem(text);
        items.push(newItem);
        this.saveItems(items);
        return newItem;
    },

    /**
     * 아이템을 삭제합니다.
     * @param {number} id - 삭제할 아이템 ID
     */
    deleteItem(id) {
        const items = this.loadItems();
        const filteredItems = items.filter(item => item.id !== id);
        this.saveItems(filteredItems);
    },

    /**
     * 아이템의 완료 상태를 토글합니다.
     * @param {number} id - 토글할 아이템 ID
     */
    toggleItem(id) {
        const items = this.loadItems();
        const item = items.find(item => item.id === id);
        if (item) {
            item.completed = !item.completed;
            this.saveItems(items);
        }
    },

    /**
     * 완료된 모든 아이템을 삭제합니다.
     */
    clearCompleted() {
        const items = this.loadItems();
        const activeItems = items.filter(item => !item.completed);
        this.saveItems(activeItems);
    },

    /**
     * 모든 아이템을 삭제합니다.
     */
    clearAll() {
        this.saveItems([]);
    },

    /**
     * 아이템 통계를 계산합니다.
     * @returns {Object} 통계 객체 {total, completed, remaining}
     */
    getStats() {
        const items = this.loadItems();
        const completed = items.filter(item => item.completed).length;
        return {
            total: items.length,
            completed: completed,
            remaining: items.length - completed
        };
    }
};