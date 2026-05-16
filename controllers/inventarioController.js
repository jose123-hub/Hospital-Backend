const Medicamento = require('../models/Medicamento');

exports.crearMedicamento = async (req, res) => {
    try {
        const nuevoMedicamento = new Medicamento(req.body);
        await nuevoMedicamento.save();
        res.status(201).json({ mensaje: "Medicamento registrado", nuevoMedicamento });
    } catch (error) {
        res.status(400).json({ mensaje: "Error al registrar", error: error.message });
    }
};

exports.obtenerMedicamentos = async (req, res) => {
    try {
        const medicamentos = await Medicamento.find();
        res.status(200).json(medicamentos);
    } catch (error) {
        res.status(500).json({ mensaje: "Error al obtener datos" });
    }
};

exports.actualizarMedicamento = async (req, res) => {
    try {
        const actualizado = await Medicamento.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json({ mensaje: "Actualizado con éxito", actualizado });
    } catch (error) {
        res.status(400).json({ mensaje: "Error al actualizar" });
    }
};

exports.eliminarMedicamento = async (req, res) => {
    try {
        await Medicamento.findByIdAndDelete(req.params.id);
        res.status(200).json({ mensaje: "Medicamento eliminado correctamente" });
    } catch (error) {
        res.status(400).json({ mensaje: "Error al eliminar" });
    }
};