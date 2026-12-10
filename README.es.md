# Empresas y Organizaciones

Asignatura de Empresas y Organizaciones de **Computer Science Practice**, un proyecto con material
de refuerzo para el Grado en Ingeniería Informática. Explica cómo funcionan y se dirigen las
empresas y otras organizaciones: estrategia, estructura, finanzas, responsabilidad social, datos y
riesgos. El contenido sigue los planes de estudio de las universidades españolas.

Web: https://computer-science-practice.github.io/organizaciones/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con ejemplos propios. |
| Conceptos | Una ficha por concepto: definiciones, modelos, métodos… |
| Resumen | Versión condensada de cada tema, para repasar. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia. Los temas se publican
por bloques.

## Temario

Trece temas en cuatro bloques:

**La organización**

1. La organización y su entorno
2. Objetivos y estrategia
3. La dirección
4. Las áreas de la empresa
5. Estructura organizativa

**Finanzas**

6. Patrimonio y cuentas anuales
7. Análisis financiero
8. Análisis de inversiones
9. La economía y la empresa

**Responsabilidad y emprendimiento**

10. Ética y responsabilidad social
11. Crear una empresa

**Datos y riesgos**

12. Los datos en la organización
13. Riesgos y continuidad

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
astro.config.mjs         ← configuración de la asignatura
```

La configuración común, el encabezado, el pie, las fórmulas y el despliegue vienen del
repositorio compartido [toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Cada cambio que llega a `main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
