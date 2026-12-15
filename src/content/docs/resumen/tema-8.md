---
title: 'Tema 8. Análisis de inversiones'
description: Resumen del tema 8 de Empresas y Organizaciones para repasar.
sidebar:
  label: '8. Análisis de inversiones'
  order: 8
---

## Lo básico

- [[inversion|Inversión]]: pagar hoy un desembolso inicial ($A$) a cambio de cobros futuros. De
  renovación, modernización, expansión o estratégica.
- [[flujo-de-caja|Flujo de caja]]: $F_t = \text{cobros}_t - \text{pagos}_t$. Desde el beneficio: se
  suma la amortización.
- [[valor-del-dinero-en-el-tiempo|Valor del dinero en el tiempo]]: un euro de hoy vale más que uno
  de mañana. Actualizar: $V_0 = \dfrac{V_n}{(1 + k)^n}$, con $k$ la tasa de descuento.

## Métodos

| Método | Cálculo | Se acepta si |
|---|---|---|
| [[plazo-de-recuperacion\|Plazo de recuperación]] | $A / F$, o sumar flujos hasta llegar a $A$ | No pasa del máximo fijado |
| [[tasas-contables-de-inversion\|TRC]] | Beneficio medio anual / inversión | Supera el mínimo |
| [[tasas-contables-de-inversion\|TAC]] | Ahorro anual / inversión neta | Supera el mínimo |
| [[valor-actual-neto\|VAN]] | $-A + \sum \dfrac{F_t}{(1 + k)^t}$ | $\text{VAN} > 0$ |
| [[tasa-interna-de-rentabilidad\|TIR]] | La tasa con la que $\text{VAN} = 0$ | $\text{TIR} > k$ |
| [[indice-de-rentabilidad\|Índice de rentabilidad]] | $\text{VAN} / A$ | $\text{IR} > 0$ |

Los tres primeros son **estáticos**: no tienen en cuenta cuándo llega el dinero. El plazo, además, no
mira lo que pasa después de recuperar la inversión.

## Para decidir

- Un proyecto o elegir uno entre varios: **VAN**.
- Dinero limitado para varios proyectos: ordenar por **índice de rentabilidad**.
- VAN y TIR pueden ordenar distinto: la TIR es un porcentaje y no dice cuántos euros se ganan.
- Si $k$ sube, el VAN baja.
- El desembolso inicial no se actualiza.
- La TIR se despeja con uno o dos años; con más, por tanteo: VAN positivo, subir la tasa; negativo,
  bajarla.
