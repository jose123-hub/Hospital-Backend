const mongoose = require('mongoose');

const MedicamentoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    categoria: { type: String, required: true },
    stock: { type: Number, default: 0 },
    precio: { type: Number, required: true },
    lote: String,
    fechaVencimiento: Date
}, { timestamps: true });

module.exports = mongoose.model('Medicamento', MedicamentoSchema);