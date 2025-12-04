import BaseController from './BaseController';
import AvisosService from '../database/AvisosService';

class AvisosController extends BaseController {
    avisos = [];
    initialized = false;

    async initialize() {
        if (this.initialized) return;
        this.initialized = true;
        await this.fetchAvisos();
    }

    async fetchAvisos() {
        this.avisos = await AvisosService.getAll();
        this.notifyListeners();
        return this.avisos;
    }

    getAll() {
        return this.avisos;
    }

    getById(id) {
        return this.avisos.find(aviso => aviso.id === id) || null;
    }

    async fetchAvisoById(id) {
        const aviso = await AvisosService.getById(id);
        if (!aviso) {
            return null;
        }
        const exists = this.avisos.some(item => item.id === id);
        if (exists) {
            this.avisos = this.avisos.map(item => (item.id === id ? aviso : item));
        } else {
            this.avisos = [aviso, ...this.avisos];
        }
        this.notifyListeners();
        return aviso;
    }

    async createAviso(payload) {
        const created = await AvisosService.create(payload);
        this.avisos = [created, ...this.avisos];
        this.notifyListeners();
        return created;
    }

    async updateAviso(id, payload) {
        const updated = await AvisosService.update(id, payload);
        this.avisos = this.avisos.map(aviso => (aviso.id === id ? updated : aviso));
        this.notifyListeners();
        return updated;
    }

    async deleteAviso(id) {
        await AvisosService.remove(id);
        this.avisos = this.avisos.filter(aviso => aviso.id !== id);
        this.notifyListeners();
    }
}

export default new AvisosController();
