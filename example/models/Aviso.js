class Aviso {
    constructor({ id = null, titulo, descripcion, fecha, categoria, prioridad }) {
        this.id = id;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.fecha = fecha;
        this.categoria = categoria;
        this.prioridad = prioridad;
    }
}

export default Aviso;

