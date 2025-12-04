import BaseController from './BaseController.js';
import AvisosService from '../database/AvisosService.js';

class AvisosController extends BaseController {
    avisos = [];

    async initialize() {
        await this.fetchAvisos();
    }

    async fetchAvisos() {
        this.avisos = await AvisosService.getAll();
        this.notifyListeners();
        return this.avisos;
    }

    async createAviso(payload) {
        const created = await AvisosService.create(payload);
        this.avisos = [created, ...this.avisos];
        this.notifyListeners();
        return created;
    }

    async updateAviso(id, payload) {
        const updated = await AvisosService.update(id, payload);
        this.avisos = this.avisos.map(aviso => aviso.id === id ? updated : aviso);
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

