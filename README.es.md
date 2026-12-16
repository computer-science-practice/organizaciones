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
| Ejercicios | Más de 750 preguntas tipo test de tres niveles, con pistas y la razón de cada opción, y un examen por tema. En los temas de finanzas, muchas son de cálculo. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Recursos | Libros abiertos, guías, herramientas y datos oficiales. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Trece temas en cuatro bloques:

**La organización**

1. [La organización y su entorno](https://computer-science-practice.github.io/organizaciones/temario/tema-1/)
2. [Objetivos y estrategia](https://computer-science-practice.github.io/organizaciones/temario/tema-2/)
3. [La dirección](https://computer-science-practice.github.io/organizaciones/temario/tema-3/)
4. [Las áreas de la empresa](https://computer-science-practice.github.io/organizaciones/temario/tema-4/)
5. [Estructura organizativa](https://computer-science-practice.github.io/organizaciones/temario/tema-5/)

**Finanzas**

6. [Patrimonio y cuentas anuales](https://computer-science-practice.github.io/organizaciones/temario/tema-6/)
7. [Análisis financiero](https://computer-science-practice.github.io/organizaciones/temario/tema-7/)
8. [Análisis de inversiones](https://computer-science-practice.github.io/organizaciones/temario/tema-8/)
9. [La economía y la empresa](https://computer-science-practice.github.io/organizaciones/temario/tema-9/)

**Responsabilidad y emprendimiento**

10. [Ética y responsabilidad social](https://computer-science-practice.github.io/organizaciones/temario/tema-10/)
11. [Crear una empresa](https://computer-science-practice.github.io/organizaciones/temario/tema-11/)

**Datos y riesgos**

12. [Los datos en la organización](https://computer-science-practice.github.io/organizaciones/temario/tema-12/)
13. [Riesgos y continuidad](https://computer-science-practice.github.io/organizaciones/temario/tema-13/)

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← preguntas de cada tema (una por archivo YAML, en los dos idiomas)
src/content/temas/       ← cuántas preguntas de cada nivel salen en la práctica y en el examen
astro.config.mjs         ← configuración de la asignatura
```

La configuración común, el encabezado, el pie, las fórmulas y el despliegue vienen del
repositorio compartido [toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
