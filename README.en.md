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
| Exercises | Over 750 multiple-choice questions at three levels, with hints and the reason behind each option, and an exam per topic. In the finance topics, many involve calculation. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Resources | Open books, guides, tools and official data. |
| References | Where the material comes from, with the course bibliography. |

Everything is in Spanish and English. Spanish is the reference version.

## Syllabus

Thirteen topics in four blocks:

**The organisation**

1. [The organisation and its environment](https://computer-science-practice.github.io/organizaciones/en/temario/tema-1/)
2. [Objectives and strategy](https://computer-science-practice.github.io/organizaciones/en/temario/tema-2/)
3. [Management](https://computer-science-practice.github.io/organizaciones/en/temario/tema-3/)
4. [The areas of a business](https://computer-science-practice.github.io/organizaciones/en/temario/tema-4/)
5. [Organisational structure](https://computer-science-practice.github.io/organizaciones/en/temario/tema-5/)

**Finance**

6. [Assets, liabilities and annual accounts](https://computer-science-practice.github.io/organizaciones/en/temario/tema-6/)
7. [Financial analysis](https://computer-science-practice.github.io/organizaciones/en/temario/tema-7/)
8. [Investment appraisal](https://computer-science-practice.github.io/organizaciones/en/temario/tema-8/)
9. [The economy and the business](https://computer-science-practice.github.io/organizaciones/en/temario/tema-9/)

**Responsibility and entrepreneurship**

10. [Ethics and social responsibility](https://computer-science-practice.github.io/organizaciones/en/temario/tema-10/)
11. [Starting a business](https://computer-science-practice.github.io/organizaciones/en/temario/tema-11/)

**Data and risk**

12. [Data in the organisation](https://computer-science-practice.github.io/organizaciones/en/temario/tema-12/)
13. [Risk and continuity](https://computer-science-practice.github.io/organizaciones/en/temario/tema-13/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← questions for each topic (one YAML file each, in both languages)
src/content/temas/       ← how many questions of each level appear in practice and in the exam
astro.config.mjs         ← course configuration
```

The shared configuration, header, footer, formulas and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, can be merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
