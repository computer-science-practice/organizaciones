# Business and Organisations

The Business and Organisations course of **Computer Science Practice**, a project with study
material for the Computer Engineering degree. It explains how businesses and other organisations
work and are managed: strategy, structure, finance, social responsibility, data and risk. The
content follows the curricula of Spanish universities.

Website: https://computer-science-practice.github.io/organizaciones/en/

## Content

| Section | What it includes |
|---|---|
| Notes | A full explanation of each topic, with original examples. |
| Concepts | One card per concept: definitions, models, methods… |
| Summary | A condensed version of each topic, for revision. |
| References | Where the material comes from, with the course bibliography. |

Everything is in Spanish and English. Spanish is the reference version. Topics are published
block by block.

## Syllabus

Thirteen topics in four blocks:

**The organisation**

1. The organisation and its environment
2. Objectives and strategy
3. Management
4. The areas of a business
5. Organisational structure

**Finance**

6. Assets, liabilities and annual accounts
7. Financial analysis
8. Investment appraisal
9. The economy and the business

**Responsibility and entrepreneurship**

10. Ethics and social responsibility
11. Starting a business

**Data and risk**

12. Data in the organisation
13. Risk and continuity

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
astro.config.mjs         ← course configuration
```

The shared configuration, header, footer, formulas and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Every change that reaches `main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
