export default class BaseController {
    constructor() {
        this.listeners = [];
    }

    async initialize() {}

    addListener(callback) {
        this.listeners.push(callback);
    }

    removeListener(callback) {
        this.listeners = this.listeners.filter(listener => listener !== callback);
    }

    notifyListeners() {
        this.listeners.forEach(listener => listener());
    }
}
