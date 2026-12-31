# Journal 401

The in-house journal of Lab 401. Made for fun only.

**Live site:** https://journal-401.github.io/Journal-401/

**Publisher:** LAB-401, "Best in the whole Universe", Republic of 401, Milky Brew Galaxy

- **Editor-in-Chief & Chief Tea Officer:** Dr. Ida Entity
- **Chief Coffee Officer (Milky Brew Division):** Dr. Cap Puccino
- **Head of the Department of Counterexamples:** Dr. Zero D. Visor
- **Associate Editor for Things That Are Obvious:** Dr. Al Zebra
- **Reviewer 2 (Permanent Position):** Dr. Re V. Ur-Too
- **Director of the Office of Proof Termination:** Prof. Q. E. Dee
- **Associate Editor for Arbitrarily Small Contributions:** Dr. Epsilon Delta
- **Editor for Things We Believe but Cannot Prove:** Dr. Con Jecture
- **LaTeX Compliance Officer (Badness 10000):** Prof. Overfull H. Box
- **Chief Snack Officer (Referee Welfare):** Dr. Sam Osa

## Files

```
index.html                          Home page (current issue, about, board, submit)
submit.html                         Author guidelines + "Submit your paper" button
editor.html                         Editor's Desk (locked, invited editors only; built from the private kit)
papers/j401-2027-001.html           Paper 2027-001: "All Series Converge (in the Extraordinary Sense)"
papers/j401-2026-009.html           Paper 9: "Schrödinger's Equation: True and False at the Same Time"
papers/j401-2026-008.html           Paper 8: "NP = P or NP ≠ P? Lab 401 Settles an Argument with Itself"
papers/j401-2026-007.html           Paper 7: "There Is No Prime Number"
papers/j401-2026-006.html           Paper 6: "Division by Zero Is Possible"
papers/j401-2026-005.html           Paper 5: "Every Graph Is Planar"
papers/j401-2026-004.html           Paper 4: "The Complexity Class 𝒪(0): Problems Solved in One Second, in the Mind, Blindly"
papers/j401-2026-003.html           Paper 3: "Every Connected Graph Is a Bouquet"
papers/j401-2026-002.html           Paper 2: "All Non-negative Integers Are Palindromes"
papers/j401-2026-001.html           Paper 1: "NP = P if and only if P = 0 or N = 1"
assets/style.css                    Shared style
assets/config.js                    YOUR REPO NAME GOES HERE (one line)
.github/ISSUE_TEMPLATE/             Submission form and referee report form
.nojekyll                           Tells GitHub Pages to serve the files as they are
```

## 1. Put it on GitHub Pages

1. Make a new **public** repository on GitHub, for example `Journal-401`.
2. Open `assets/config.js` and check that `JOURNAL_REPO` is your username and repository name (now `Journal-401/Journal-401`). Also update the URL in `.github/ISSUE_TEMPLATE/config.yml`.
3. Upload all the files to the repository, keeping the folders as they are.
   The `.github` folder is hidden on some computers; make sure it is uploaded too.
   (Terminal: `git init`, `git add .`, `git commit -m "Journal 401"`,
   `git remote add origin https://github.com/Journal-401/Journal-401.git`, `git push -u origin main`.)
4. On GitHub, open **Settings → Pages**. Choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
5. Open **Settings → General → Features** and check that **Issues** is turned on.
6. The site will be live at `https://journal-401.github.io/Journal-401/` after a minute or two.

## 2. How submission and review work

GitHub Pages cannot store uploaded files, so submissions go to the repository's **Issues**.

**Authors**
- Click "Submit your paper" on the site. A GitHub form opens.
- They fill in title, authors, abstract and article type, drag their PDF into the form, and choose snacks for the referees.
- Each submission gets a number, for example #7, and the label `submission`.

**Editor (you)**
- Open the submission queue (link on the site) and click a submission.
- Click the PDF link inside it to download and read it.
- Board members can write a referee report with the "Referee report" form. It asks them to score correctness and humour.
- Go to **Editor's Desk** on the site. Fill in the scores, cups of tea and coffee, and decision. It writes a decision letter for you.
- Click **Copy letter** and paste it as a comment on the submission.
- Add a label such as `accepted` or `revision`, and close the issue when it is done.

Labels you may want to create (Issues → Labels): `submission`, `referee-report`, `accepted`, `revision`, `rejected`.

Note: submitters need a free GitHub account, and all submissions are public.

## 3. Publish an accepted paper

1. Copy `papers/j401-2026-001.html` to a new file, for example `papers/j401-YYYY-NNN.html`.
2. Change the title, authors, dates, abstract and body. (Or link to the author's PDF instead.)
3. On `index.html`, copy one `<article class="article-card">` block and point it to the new file.

Maths is written in LaTeX between `$ ... $` (inline) or `$$ ... $$` (display).

## Editor's Desk (invited editors only)

`editor.html` is locked. Its content is encrypted, and each invited editor
opens it with a personal invitation code. The source, the build script and
the list of codes live in a separate private kit (`editor-desk-private`).
Never add that kit to this repository. To change the desk or the list of
editors, edit the kit, run its build script, and replace `editor.html` here.


