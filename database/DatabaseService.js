import * as SQLite from 'expo-sqlite';

class DatabaseService {
    constructor() {
        this.db = null;
        this.initialized = false;
    }

    async initialize() {
        if (this.initialized) return;
        this.db = await SQLite.openDatabaseAsync('domus_app.db');
        await this.db.runAsync('PRAGMA journal_mode = WAL;');
        await this.db.runAsync('PRAGMA foreign_keys = ON;');
        await this.createTables();
        await this.seedDefaultAvisos();
        this.initialized = true;
    }

    async createTables() {
        await this.db.runAsync(`
            CREATE TABLE IF NOT EXISTS avisos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                titulo TEXT NOT NULL,
                descripcion TEXT,
                fecha TEXT NOT NULL,
                categoria TEXT,
                prioridad TEXT
            );
        `);
    }

    async seedDefaultAvisos() {
        const exists = await this.db.getFirstAsync('SELECT id FROM avisos LIMIT 1');
        if (!exists) {
            const now = new Date();
            const baseDate = now.toISOString();
            await this.db.runAsync(
                `INSERT INTO avisos (titulo, descripcion, fecha, categoria, prioridad)
                 VALUES
                    ('Mantenimiento de elevadores', 'Se realizará mantenimiento preventivo en los elevadores el próximo lunes de 9:00 a 13:00 hrs.', ?, 'Mantenimiento', 'Alta'),
                    ('Asamblea general', 'Reunión informativa para revisar presupuestos y reglamentos del 2026.', ?, 'Eventos', 'Media'),
                    ('Actualización de seguridad', 'Se instalarán nuevas cámaras en los accesos principales esta semana.', ?, 'Seguridad', 'Alta')`,
                [baseDate, baseDate, baseDate]
            );
        }
    }

    getDB() {
        return this.db;
    }
}

export default new DatabaseService();
