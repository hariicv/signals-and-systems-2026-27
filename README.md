# Signals and Systems — 2026-27

Course repository: lecture notes, Python notebooks, assignments and quizzes.

📱 **Quizzes:** https://hariicv.github.io/signals-and-systems-2026-27/quizzes/

## How to use this repo (students)

- **Read notes:** open `lectures/` and click a PDF.
- **Run notebooks with nothing to install:** click the **Open in Colab** badge next to a notebook (works on phone/laptop with a Google account). *File → Save a copy in Drive* to keep your own edits.
- **Get updates:** if you cloned the repo, run `git pull` each week.
- **Questions:** use the **Discussions** tab. Someone else probably has the same question.
- **Found a mistake?** Open an Issue, or fork the repo and send a Pull Request.

## Schedule

| Week | Topic | Notes | Notebook | Quiz |
|---|---|---|---|---|
| 1 | Signals, systems, LTI properties, convolution | `lectures/01_intro.pdf` | [01 Convolution](notebooks/01_convolution.ipynb) [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/hariicv/signals-and-systems-2026-27/blob/main/notebooks/01_convolution.ipynb) | [Week 1](https://hariicv.github.io/signals-and-systems-2026-27/quizzes/quiz.html?q=week01) |
| 2 | Fourier series | | | |
| 3 | Continuous-time Fourier transform | | | |
| 4 | Discrete-time Fourier transform | | | |
| 5 | Sampling and aliasing | | | |
| 6 | Laplace transform | | | |
| 7 | z-transform | | | |

## Repo layout

```
lectures/      lecture notes (PDF)
notebooks/     Python/Jupyter notebooks (NumPy, SciPy, Matplotlib)
assignments/   problem sets
quizzes/       mobile quiz pages (served by GitHub Pages)
apps-script/   optional Google Sheet score collector (for the instructor)
```

---

## Instructor setup (one time)

1. **Create the repo:** on GitHub, *New repository* → name `signals-and-systems-2026-27` → Public. Upload these files (drag and drop works) or push with git:
   ```bash
   git init && git add . && git commit -m "Course starter"
   git branch -M main
   git remote add origin https://github.com/hariicv/signals-and-systems-2026-27.git
   git push -u origin main
   ```
2. **Turn on GitHub Pages:** *Settings → Pages → Source: Deploy from a branch → `main` / `(root)`* → Save. After about a minute the quizzes are live at `https://hariicv.github.io/signals-and-systems-2026-27/quizzes/`.
3. **Turn on Discussions:** *Settings → General → Features → Discussions*.
4. **(Optional) Record scores** in a Google Sheet: follow `apps-script/README.md`.

## Adding a new quiz

1. Copy `quizzes/week01.json` to `quizzes/week02.json` and edit the questions.
   - `answer` is the **index** of the correct option, counting from 0 (first option = 0).
   - Write maths in LaTeX between `\\(` and `\\)`. In JSON every backslash is doubled, e.g. `"\\(X(e^{j\\omega})\\)"`.
   - `timeLimitMinutes: 0` means no timer. `showAnswersAtEnd: false` hides the answers after submission.
2. Add a link for it in `quizzes/index.html`.
3. Commit and push. It goes live within a minute or two.
4. **In class:** turn the quiz link into a QR code (any free QR generator, or Chrome's *Share → Create QR code*) and put it on the projector.

> Quiz pages need to be opened through GitHub Pages (or a local server: `python -m http.server` inside the repo, then visit `http://localhost:8000/quizzes/`). Double-clicking `quiz.html` will not load the questions.
