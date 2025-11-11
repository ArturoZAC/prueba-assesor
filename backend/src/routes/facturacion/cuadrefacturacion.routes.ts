import { editarCuadreFacturacion, eliminarCuadreFacturacion, exportarExcelCuadreFacturacion, obtenerCuadreFacturacionPorId, obtenerTodosCuadreFacturacion, registrarCuadreFacturacion } from "../../controllers/facturacion/cuadrefacturacion.controller";
import { Router } from "express";

const router = Router()

router.get("", obtenerTodosCuadreFacturacion)
router.get("/:id", obtenerCuadreFacturacionPorId)
router.post("", registrarCuadreFacturacion)
router.post("/:id", editarCuadreFacturacion)
router.post("/borrar/:id", eliminarCuadreFacturacion)
router.post('/exportar/tabla-excel', exportarExcelCuadreFacturacion)

export default router;