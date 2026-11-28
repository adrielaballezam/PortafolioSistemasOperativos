import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const actividades = defineCollection({
  loader: glob({ base: './src/content/actividades', pattern: '**/*.md' }),
  schema: z.object({
    titulo: z.string(),
    numero: z.number(),                         // 1 a 16, para ordenar
    tipo: z.enum(['Tarea', 'Programa']),
    unidad: z.number().min(1).max(7),           // unidad del programa de la materia
    fecha: z.coerce.date(),
    resumen: z.string(),
    material: z.string(),                       // ej. "C++ · PDF"
    version: z.number().optional(),             // solo programas: versión del simulador
    enBina: z.boolean().default(false),
    enProceso: z.boolean().default(false),      // para la A15
  }),
});

export const collections = { actividades };