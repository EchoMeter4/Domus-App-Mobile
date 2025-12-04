import DatabaseService from './DatabaseService.js';
import Aviso from '../models/Aviso.js';

class AvisosService {
    db = null;

    async init() {
        if (!this.db) {
            await DatabaseService.initialize();
            this.db = DatabaseService.getDB();
        }
    }

    async getAll() {
        await this.init();
        const rows = await this.db.getAllAsync('SELECT * FROM avisos ORDER BY fecha DESC');
        return rows.map(row => new Aviso(row));
    }

    async getById(id) {
        await this.init();
        const row = await this.db.getFirstAsync('SELECT * FROM avisos WHERE id = ?', [id]);
        return row ? new Aviso(row) : null;
    }

    async create(aviso) {
        await this.init();
        const result = await this.db.runAsync(
            `INSERT INTO avisos (titulo, descripcion, fecha, categoria, prioridad)
             VALUES (?, ?, ?, ?, ?)`,
            [aviso.titulo, aviso.descripcion, aviso.fecha, aviso.categoria, aviso.prioridad]
        );
        return {...aviso, id: result.lastInsertRowId };
    }

    async update(id, aviso) {
        await this.init();
        await this.db.runAsync(
            `UPDATE avisos
             SET titulo = ?, descripcion = ?, fecha = ?, categoria = ?, prioridad = ?
             WHERE id = ?`,
            [aviso.titulo, aviso.descripcion, aviso.fecha, aviso.categoria, aviso.prioridad, id]
        );
        return {...aviso, id };
    }

    async remove(id) {
        await this.init();
        await this.db.runAsync('DELETE FROM avisos WHERE id = ?', [id]);
    }
}

export default new AvisosService();

