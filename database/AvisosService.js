import DatabaseService from './DatabaseService';
import Aviso from '../models/Aviso';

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
        const sanitized = new Aviso({
            ...aviso,
            fecha: aviso.fecha || new Date().toISOString(),
        });
        const result = await this.db.runAsync(
            `INSERT INTO avisos (titulo, descripcion, fecha, categoria, prioridad)
             VALUES (?, ?, ?, ?, ?)`,
            [sanitized.titulo, sanitized.descripcion, sanitized.fecha, sanitized.categoria, sanitized.prioridad]
        );
        return new Aviso({ ...sanitized, id: result.lastInsertRowId });
    }

    async update(id, aviso) {
        await this.init();
        const sanitized = new Aviso({ ...aviso, id });
        await this.db.runAsync(
            `UPDATE avisos
             SET titulo = ?, descripcion = ?, fecha = ?, categoria = ?, prioridad = ?
             WHERE id = ?`,
            [sanitized.titulo, sanitized.descripcion, sanitized.fecha, sanitized.categoria, sanitized.prioridad, id]
        );
        return sanitized;
    }

    async remove(id) {
        await this.init();
        await this.db.runAsync('DELETE FROM avisos WHERE id = ?', [id]);
    }
}

export default new AvisosService();
