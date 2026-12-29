# Daily article writer

A scheduled Claude task runs this every morning. It writes **3 Georgian blog articles** for
homerehab.ge, each with its own Facebook text, and sends them to the social media agent
(NickPip/atomic-social). It publishes nothing.

atomic-social checks them and sends the 3 options at once, each with its branded card, to the Home
Rehab Telegram chat. The owner and the
specialists read them there. One tap publishes the chosen article on the blog and posts it to the
HomeRehab Facebook Page. That tap is the medical review, so write every article as if a
physiotherapist will check it, because one will.

## What the task does

1. Read this file, `app/lib/rehabilitation.ts` (the condition pages and their slugs) and
   `app/lib/site.ts` (the phone number: use `PHONE_DISPLAY` exactly, never type one yourself).
2. See what already exists, so nothing repeats:
   - published posts: `https://www.homerehab.ge/api/posts?locale=ka&limit=100&depth=0`
     (`title` and `slug`);
   - the options of the last 14 days: `node scripts/atomic-social.mjs recent article` (what was
     sent to atomic-social, with each option's `condition` and whether it was picked), and the
     branches `article-options/*` (from before the switch, and any day that fell back to one).
3. Pick 3 topics from the list below:
   - **three different conditions**: never two options on the same `condition`, even for
     different readers or angles (2026-12-27 had three on flat feet; owner, 2026-12-28);
   - **no condition published in the last 60 days**: match the published posts' titles and slugs
     against the condition pages; if a condition had a post in that time, pick another;
   - **no condition offered in the last 14 days' options**, unless every condition has been;
   - if possible, a different reader for each (a parent, an older person, a family member caring
     for someone, someone after surgery).
   Before pushing, check the manifest: three different `condition` values. If you can't find three
   conditions that pass, push fewer options rather than repeat one.
4. Write the 3 articles and the manifest (formats below), following "Georgian that reads naturally".
   Then do a separate editing pass on every article, title, excerpt and Facebook text, as the
   checklist at the end of that section says. Rewrite; don't just mark problems.
5. Send them to atomic-social: `node scripts/atomic-social.mjs send article <YYYY-MM-DD>` (today in
   Tbilisi). It reads the files under `article-options/` (formats below); don't commit them.
   - **"Sent" or "Already sent" (exit 0):** done. No branch, no commit, no push.
   - **"refused" (exit 3):** the problems follow, one per field. Fix the articles or the manifest
     and send again, twice at most. If it still refuses, fall back to the branch and say why.
   - **"nothing was sent" (exit 2):** the key isn't set (`INTAKE_KEY_HOMEREHAB`) or atomic-social
     can't be reached. Fall back to the branch: create `article-options/<YYYY-MM-DD>` from
     `origin/main`, commit only the files under `article-options/`, push it, and atomic-social
     sends it at 10:00 Tbilisi time. If today's branch already exists, stop.
6. Delete `article-options/*` branches older than 14 days.

Never: open a pull request, push to `main` or `staging`, change any other file, write to a
database, send the options anywhere but atomic-social, or put a token or password anywhere
(`INTAKE_KEY_HOMEREHAB` stays in the environment and is never printed). If something is unclear, push fewer options rather
than guess.

## Extra batch, started on demand

The owner can ask for more options outside the daily run, from Telegram (`/generate`,
NickPip/atomic-social, Jira AS-31). That run is `.github/workflows/generate-options.yml` in GitHub
Actions, and its prompt gives you `DATE` (today in Tbilisi) and `BATCH` (2 to 9). Everything above
applies, with these changes:

- The branch is `article-options/$DATE-$BATCH`. Step 5 checks that branch, not today's daily one.
- Today's daily options and any earlier extra batch count as offered in the last 14 days (step 3),
  so pick other conditions.
- The manifest has `"batch": <BATCH>` (a number) next to `"date"`. The daily run leaves it out.
- Don't run `scripts/atomic-social.mjs send`, create the branch, commit, push or delete old
  branches (steps 5 and 6). Leave the files
  under `article-options/` in the working tree: the workflow checks them and pushes the branch,
  and it refuses any other changed file.
- There is no access to the remote: every branch is already fetched, so use `git branch -r` and
  `git show origin/<branch>:<file>` to read the last 14 days' options.

Each batch allows one pick, so an extra batch can put a second article on the blog that day
(owner's decision, 2026-12-28).

## The options files

`article-options/manifest.json`

```json
{
  "date": "2026-12-27",
  "options": [
    {
      "slug": "brtqelterpianoba-skolis-asakshi",
      "title": "ბრტყელტერფიანობა სკოლის ასაკში: როდის უნდა შეწუხდეს მშობელი",
      "excerpt": "1–2 sentences, at most 300 characters, shown on the blog list and in Google.",
      "facebook": "The Facebook text (see below).",
      "condition": "brtqelterpianoba",
      "reader": "parents"
    }
  ]
}
```

- `slug`: Latin letters, digits and hyphens, at most 80 characters, transliterated like the existing
  pages (`zurgis-tkivili`). Must not match a published post's slug.
- `condition`: the slug of the matching page in `app/lib/rehabilitation.ts`.
- `article-options/<slug>.md`: the article body in Markdown, **without** the title (it comes from
  the manifest).

## The article

- Georgian, 600 to 900 words, plain words a patient's family understands. Explain any medical term
  the first time it appears.
- Open with the reader's situation in 2–3 sentences, then `##` sections (3 to 5), short paragraphs,
  a bullet list where it helps. No `#` heading.
- Facts only where a reputable source supports them (WHO, NHS, Mayo Clinic, professional
  associations, peer-reviewed reviews). No made-up numbers. End with `## წყაროები` and 2–4 links.
- No doses, no medicines, no diagnosis, no promise of a cure or of a time to recover. Include a short
  "when to see a doctor straight away" part when the condition has warning signs.
- Link once to the matching condition page, e.g. `[ბრტყელტერფიანობა ბავშვებში](/rehabilitacia/brtqelterpianoba)`.
- End with `## როგორ შეგვიძლია დაგეხმაროთ`: what a home visit by a HomeRehab physiotherapist looks
  like, and `დაგვირეკეთ: <PHONE_DISPLAY>` to book a specialist.

## Georgian that reads naturally

The owner wants articles that read as if a Georgian physiotherapist wrote them for a family, not
as a translation. Think in Georgian from the first sentence; never draft in English and translate.

- **Address the reader as „თქვენ" throughout** (გტკივათ, მიმართეთ, შეგიძლიათ). Never switch to
  „შენ", and don't mix polite and casual forms in one article.
- **Short sentences, one idea each**, about 20 words at most. Split chains of „რომელიც…, რაც…".
- **Verbs, not noun chains.** „ტკივილი მცირდება", not „ხდება ტკივილის შემცირება"; „ვჭიმავთ
  კუნთებს", not „კუნთების გაჭიმვა ხორციელდება". Avoid „ხორციელდება", „წარმოადგენს", „აღნიშნული",
  „მოცემული" and other office words.
- **No English calques.** Not „ეს არის მნიშვნელოვანი აღინიშნოს", „მიიღეთ ზომები", „დარწმუნდით,
  რომ…" at every turn, „გააკეთეთ ვარჯიში" (say „ივარჯიშეთ"), „ამ სტატიაში ჩვენ განვიხილავთ"
  (start with the reader's situation instead).
- **Only real words.** If you are not sure a verb form exists or sounds natural, use a simpler
  sentence. Never coin words. (A past draft wrote „გიხევდებათ" for "stiff"; the site says
  „ხისტია".)
- **Same words as the site.** Use the glossary below, which comes from the condition pages in
  `app/lib/rehabilitation.ts`. When a term isn't listed, use the word those pages use.
- **Headings in plain sentence form**, no Title Case, no colon-heavy English patterns.
- **Georgian punctuation:** „…" for quotes, an en dash for ranges (3–10 წელი), no exclamation marks
  in the article body.

### Glossary

| English | Georgian on homerehab.ge |
| --- | --- |
| flat feet | ბრტყელტერფიანობა |
| arch of the foot | ტერფის შიდა თაღი (not „შიგნითა") |
| insoles | ორთოპედიული ჩასადები (სტელკები) |
| stiff (foot, joint) | ხისტი |
| swelling | შეშუპება |
| limping | კოჭლობა |
| ankle / lower leg | კოჭი / წვივი |
| tendon | მყესი |
| balance and coordination | წონასწორობა და კოორდინაცია |
| session | სეანსი |
| home exercise programme | სახლის პროგრამა, ვარჯიშები ვიზიტებს შორის |
| doctor's report | ექიმის დასკვნა |
| the treating doctor | მკურნალი ექიმი |
| the doctor makes the diagnosis | დიაგნოზს ექიმი სვამს |
| see a doctor | მიმართეთ ექიმს (ორთოპედს, პედიატრს, ნევროლოგს) |
| emergency number | 112 |

### Editing pass (do it on every option before pushing)

Read each text again as a Georgian editor, sentence by sentence, and rewrite whatever fails:

1. Does it sound like natural spoken Georgian, or like a translation? Rewrite translated ones.
2. Any word you're unsure exists, or a term that differs from the glossary? Replace it.
3. Polite „თქვენ" form everywhere, verbs agreeing with it?
4. Any sentence over ~20 words or with a noun chain? Split it, use a verb.
5. Title and Facebook text: would a Georgian parent or patient stop scrolling for it?
6. Facts still match the sources, and the phone number is exactly `PHONE_DISPLAY`?
7. Count before pushing, and fix any option that is off: the text after the front matter has
   600 to 900 words (`awk 'f>=2; /^---$/{f++}' article-options/<slug>.md | wc -w`), and it has at
   most 7 `##` headings in all: 3 to 5 sections, then `## წყაროები` and
   `## როგორ შეგვიძლია დაგეხმაროთ` (`grep -c '^## ' article-options/<slug>.md`). atomic-social
   checks the same numbers and flags an option that breaks them in Telegram.

## The Facebook text

It is what makes people stop scrolling and open the article. 3 to 5 short lines, at most 600
characters:

1. A hook aimed at the people who need it, a question or a surprising fact
   ("თქვენი შვილი ხშირად იღლება სიარულისას?" for flat feet, aimed at parents).
2. One line that raises the question the article answers, without giving the whole answer away.
3. `სრული სტატია ბმულზე 👇` (the link and its card are added automatically, never paste a URL).
4. `ჩასაწერად დაგვირეკეთ: <PHONE_DISPLAY>`

At most 2 emoji. No fear-mongering, nothing untrue, no "100%" or "guaranteed", no hashtags walls
(0–2 hashtags).

## Topics

Rotate through the conditions in `app/lib/rehabilitation.ts` (stroke, knee and hip replacement, hip
fracture, back pain, Parkinson's, flat feet, scoliosis, arthrosis, physiotherapy for babies,
multiple sclerosis, fractures, cruciate ligament, shoulder, neck, breathing rehabilitation…). Good
angles: first signs and when to act, what helps at home, common mistakes, what to expect in the
first weeks after surgery, how a family member can help, exercises a physiotherapist usually starts
with (described in general, never as a prescription), myths. Prefer what Georgians search for:
the Search Console queries in `SEO.md`, when listed there.
