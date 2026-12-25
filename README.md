# Showdown School

An online poker school for a group of friends: 10 courses with 75 lessons, exams, drills, calculators, six-seat tables and tournaments against computer players, and a coach who grades every move. No real money anywhere.

It is a plain static site. There is no framework: open `site/index.html` in a browser and it runs.

| Folder | What is in it |
| --- | --- |
| `site/` | The finished site |
| `content/` | The lessons as JSON, one file per course, plus the glossary and the told hands |
| `engine/` | Hand values, odds and opening charts |
| `tools/` | The format of the lessons (`SPEC.md`), the checker, the build step and the tests |

The Mac app and its automatic updates are on their way.
