# Project specification — fictional-character site

**Week 7 preparation: complete this plan; implementation remains pending.** Exactly three pages, one coherent form, and the same public `level1-capstone` repository continue into Week 8. Do not copy the private teacher implementation.

## Character, visitor, and smallest useful product

- Site title and fictional character: Pillsbury Dough Boy
- Character is original / existing; source and planned credit if existing: existing, plan to credit pillsbury
- Intended visitor and problem/interest: anyone who wants to learn more about the pillsbury dough boy
- User story (“As a ..., I want ..., so that ...”): as a PDB enthusiast i want to make a website about him so that more can share in his glory
- MVP — the smallest useful version: finished in the markdown and html
- What I will postpone/exclude: html

## Exactly three pages — content and navigation plan

Describe planned content only. Keep the HTML placeholders unchanged apart from appropriate title/heading/pending text; do not implement these sections or links this week.

| File               | Required purpose                          | My planned content                                                                        |
| ------------------ | ----------------------------------------- | ----------------------------------------------------------------------------------------- |
| `index.html`       | Home and character profile                | introduction, useful character facts, and the planned meaningful image/alternative/credit |
| `story.html`       | Story/world; gallery optional             | story structure; optional gallery ideas/captions/alternatives/credits if useful           |
| `interactive.html` | One coherent Activity/Mission Finder form | how nickname and title query serve this character's visitor                               |

Plan at least one meaningful image for the completed site; no image download or implementation is required this week. A complete gallery is optional.

Use a one-line text layout for each rough wireframe, such as header/navigation → main sections → footer. No design tool, exported image, or extra essay is needed.

- Home/profile rough wireframe: nav -> main section -> footer
- Story/world rough wireframe: nav -> images -> footer
- Interactive rough wireframe (form, feedback, results): nav -> nickname entry -> records with searchbar -> footer
- Shared navigation I will implement in Week 8: navbar
- Shared stylesheet/script paths: `css/style.css`, `js/script.js`.
- Readability at 320/1280, semantic structure, labels, visible focus, polite feedback: in html
- Outside text/image/character sources and planned credits: use [image planning](assets/images/README.md).

## Three fictional records — one consistent shape

Plan your own thematic values. Keep `title` and `topic` as strings and `minutes` as a number. Use titles with one-match and multiple-match query possibilities. This is Markdown planning data, not JavaScript implementation.

| Record | title (string)          | topic (string) | minutes to cook (number) |
| ------ | ----------------------- | -------------- | ------------------------ |
| 1      | Classic Chicken Pot Pie | Main Course    | 60                       |
| 2      | Perfect Apple Pie       | Dessert        | 180                      |
| 3      | Chicken and Dumplings   | Appetizer      | 40                       |

- Exact one-match query and expected title/count: Apple should return Perfect Apple Pie with a count of 1
- Exact multiple-match query and expected titles/count: Pie should return titles for record 1+2 with a count of 2
- Exact no-match query and expected count: Grape should return 0

## One form — validation, search, and visible state

Plan a **required fictional nickname** and an **optional title query** together. Put `novalidate` on the planned form so the browser does not stop submission before JavaScript trims/validates the nickname. The nickname remains a required application rule. Returning focus to an invalid input is recommended; a new focus feature is not an extra preparation criterion.

| Starting condition/action                                    | Required future behavior                                                                                       | My planned wording/element/function names              |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| Initial page                                                 | All three records and count 3; no personalized greeting yet                                                    | findRecipes(items, query)                              |
| Empty or spaces-only nickname, even after a valid submission | Clear old personalized greeting, show helpful feedback, restore all three/count 3, and do not run query search | replaceChildren()                                      |
| Valid nickname with surrounding spaces                       | Use the trimmed nickname as safe literal greeting text; apply current query                                    | query.trim().toLowerCase()                             |
| Valid nickname plus a matching query                         | Show only matching records and their count                                                                     | activity.title.toLowerCase().includes(normalizedQuery) |
| Valid nickname plus no-match query                           | Remove old rows, show zero count and useful recovery feedback                                                  | replaceChildren()                                      |
| Valid nickname plus empty/spaces-only query                  | Return/render all three records in a new array                                                                 | renderRecipes()                                        |
| Repeated submit or Enter                                     | Prevent default navigation; read current values; replace prior rows; preserve source                           | event.preventDefault()                                 |

- Planned parameterized search name/parameters/return: (items, query) returns matches
- Search pattern: trim/lowercase query, compare lowercased `title.includes(...)`, explicit `for...of`/`push`, new returned array, no source mutation or DOM updates inside search.
- Planned renderer name/parameter: renderRecipes(items)
- Render pattern: clear once before loop, create fresh elements, set `textContent`, append, count supplied results, polite/no-match feedback.
- Planned submit handler and current-value flow: handleSearchSubmit(event)
- Explicit Clear button: optional and ungraded; it is not part of this required preparation contract.

## Observable acceptance criteria

These supplied baseline criteria are the common target. Customize the content/data and exact expected values in the sections above and [TEST_PLAN.md](TEST_PLAN.md); do not write another criteria essay. They are future targets, not claims of actual passes.

| Baseline criterion               | Expected future result                                                                                                                                                                                                                |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Three-page site                  | Home/profile, story/world (gallery optional), and one interactive page use meaningful content and shared navigation.                                                                                                                  |
| Content and access               | At least one meaningful image is planned for the completed site; character/outside sources are credited; images have useful alternatives/captions; pages are readable at 320/1280 with semantic structure and visible keyboard focus. |
| Initial and invalid nickname     | Initial display has all three/count 3. Blank/spaces nickname clears old greeting, shows help, restores all three, and does not run query search, including after a valid search.                                                      |
| Valid greeting and title search  | Trimmed nickname appears as safe text. My exact one/multiple/no-match queries display the expected titles/counts and useful zero-result feedback.                                                                                     |
| Normalization and optional query | Case/outer spaces do not change matches; valid nickname plus empty/spaces query returns all three in a new array.                                                                                                                     |
| Repeat and data flow             | Enter/submit stays on the page, reads current input, uses a pure parameterized explicit loop, preserves source records, and replaces old rows with a count matching received results.                                                 |

## Scope boundaries and unresolved question

- Features deliberately excluded: none
- One question for instructor review: none

No functional implementation or live deployment is due in Week 7. APIs, storage, backend/accounts/payments/frameworks and new packages are outside the required scope. Week 8 deadline, final rubric, and defense logistics are to be announced.

[Back to README](README.md).
