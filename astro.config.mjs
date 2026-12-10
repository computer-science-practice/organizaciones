// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'organizaciones',
	parts: [
		{ label: { es: 'La organización', en: 'The organisation' }, topics: [1, 2, 3, 4, 5] },
		{ label: { es: 'Finanzas', en: 'Finance' }, topics: [6, 7, 8, 9] },
		{ label: { es: 'Responsabilidad y emprendimiento', en: 'Responsibility and entrepreneurship' }, topics: [10, 11] },
		{ label: { es: 'Datos y riesgos', en: 'Data and risk' }, topics: [12, 13] },
	],
	name: { es: 'Empresas y Organizaciones', en: 'Business and Organisations' },
	starlight: { customCss: ['./src/styles/organizaciones.css'] },
	description: {
		es: 'Cómo funcionan y se dirigen las empresas y otras organizaciones: estrategia, estructura, finanzas, responsabilidad social, datos y riesgos.',
		en: 'How businesses and other organisations work and are managed: strategy, structure, finance, social responsibility, data and risk.',
	},
});
