---
title: 'Tema 13. Riesgos y continuidad'
description: Resumen del tema 13 de Empresas y Organizaciones para repasar.
sidebar:
  label: '13. Riesgos y continuidad'
  order: 13
---

## Riesgos

- [[riesgo|Riesgo]]: $\text{probabilidad} \cdot \text{impacto}$. Origen: económico, ambiental, geopolítico,
  social o tecnológico. Sin datos fiables: matriz, o puntos del $1$ al $5$. Los puntos ordenan, pero un daño que
  no se puede deshacer puede ir antes.
- [[activo-amenaza-y-vulnerabilidad|Activo, amenaza y vulnerabilidad]]: lo que se protege, lo que puede dañarlo y
  la debilidad que se lo permite. Se trabaja sobre las vulnerabilidades.
- Proceso: contexto → identificar → valorar → tratar → revisar.

| [[tratamiento-del-riesgo\|Tratamiento]] | Ejemplo |
|---|---|
| Evitar | No guardar los datos |
| Reducir | Verificación en dos pasos, copias |
| Transferir | Seguro |
| Aceptar | Es pequeño, o tratarlo cuesta más |

Una medida compensa si baja el riesgo más de lo que cuesta. Casi siempre queda un riesgo
residual: si está por debajo del umbral, se acepta y se revisa cada cierto tiempo.

## Seguridad

- [[seguridad-de-la-informacion|Seguridad de la información]]: confidencialidad, integridad y disponibilidad.
  Medidas técnicas, organizativas y humanas.
- [[copia-de-seguridad|Copias de seguridad]]: regla 3-2-1 (tres copias, dos soportes, una fuera), una desconectada,
  y probarlas.

## Continuidad

- [[analisis-de-impacto|Análisis de impacto]]: qué pasa si se para cada proceso.

| Sigla | Qué es |
|---|---|
| MTD | Tiempo máximo que puede estar parado |
| RTO | Tiempo en que hay que recuperarlo; $\text{RTO} < \text{MTD}$ |
| RPO | Datos que se pueden perder, en tiempo; marca cada cuánto copiar |
| ROL | Nivel mínimo para darlo por recuperado |

- [[plan-de-continuidad|Plan de continuidad]]: alcance, análisis, estrategia, respuesta, pruebas y concienciación.
  Más amplio que el de recuperación ante desastres, que es solo informático.
- [[gestion-de-crisis|Gestión de crisis]]: prevención, preparación, respuesta y recuperación. Comunicar pronto y con
  la verdad.
- [[resiliencia|Resiliencia]]: anticiparse, resistir, adaptarse y salir reforzada, ante golpes y ante cambios lentos.
  Tiene un coste: menos eficiencia en los años buenos.
