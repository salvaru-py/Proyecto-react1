import API_URL from "../api/peluqueria.api";
import type { IServicio } from "../interfaces/servicio.interface";

export async function ObtenerServicios(): Promise<IServicio[]> {
  const respuesta = await fetch(`${API_URL}/Servicio`);

  if (!respuesta.ok) {
    throw new Error("No se pudieron obtener los servicios");
  }

  return await respuesta.json();
}

// 
export async function obtenerServicioPorId(id: number): Promise<IServicio> {
  const respuesta = await fetch(`${API_URL}/Servicio/${id}`);

  if (!respuesta.ok) {
    throw new Error("No se pudo obtener el servicio solicitado");
  }

  return await respuesta.json();
}