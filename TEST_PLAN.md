# Test plan — expected future outcomes

**Week 7 preparation only. Do not claim actual passes or implement features to complete this document.** Fill exact planned inputs and expected visible results for your three thematic records. Execution, real observations, and any eventual deployment checks belong to Week 8.

- Character/site: Pillsbury Dough Boy
- Planned three titles: Chicken Pot Pie, Perfect Apple Pie, Chicken and Dumplings
- Execution status: **Not built / planned**. Actual observations will be recorded in Week 8.
- My one-match query and title/count: chicken which returns chicken pot pie with a count of 1
- My multiple-match query and titles/count: pie, which returns chicken pot pie and perfect apple pie with a count of 2
- My no-match query: grape

## Planned form checks

Keep the required outcomes below and add your exact values/wording. A nickname is required; the title query is optional.

| Future action/input                                             | Required expected outcome                                                             | My exact planned input/result detail                |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Initial interactive page                                        | All three records/count 3, no personalized greeting                                   | input an array with three values                    |
| Submit empty nickname with any query                            | Helpful feedback, greeting cleared, all three/count 3 restored, query search not run  | use and if.. for loop                               |
| Submit spaces-only nickname                                     | Same invalid state; JavaScript trim/validation handles it                             | use includes()                                      |
| Submit valid nickname surrounded by spaces                      | Trimmed nickname in safe greeting; current query applied                              | use trim()                                          |
| Valid nickname plus one-match query                             | Exactly my matching title/count 1                                                     | use findRecipes()                                   |
| Valid nickname plus multiple-match query                        | Exactly my matching titles/count                                                      | use finRecipes()                                    |
| Valid nickname plus no-match query after a match                | Old rows removed, count 0, recovery feedback; form remains usable                     | use findRecipes()                                   |
| Valid nickname plus mixed-case/outer-space query                | Same matches as normalized query                                                      | use toLowerCase()                                   |
| Valid nickname plus empty query after filtering                 | All three restored; new returned array                                                | use if for loop                                     |
| Valid nickname plus spaces-only query                           | Same all-three state                                                                  | use if for loop                                     |
| Valid then invalid nickname with a query that otherwise matches | Old greeting cleared, helpful feedback, all three restored, no query search           | use replaceChildren()                               |
| Nickname `<b>Sky</b>` with a valid query                        | Literal characters in greeting, not interpreted HTML                                  | accept a string                                     |
| Repeat matching/no-match/empty-query submissions                | Current rows/count only; no stale/duplicate rows; source stays three                  | replaceChildren()                                   |
| Press Enter in form                                             | Same submit behavior as native button, no reload/navigation                           | handleSearchSubmit(event) -> event.preventDefault() |
| Search function called with supplied collection/query           | Explicit loop builds a new result array; no source edits or DOM changes inside search | use findActivities(items, query)                    |

## Planned page, keyboard, and layout checks

| Future check                                          | Expected outcome to describe with my design                                        |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------- |
| All three pages and shared navigation                 | home/profile, story/gallery, interactive destinations and return paths             |
| Images/content credits and alternatives               | meaningful alternatives/captions as appropriate, readable source/character credits |
| Form label association and polite status              | visible labels match controls; useful feedback/count updates                       |
| Tab/keyboard/focus                                    | reachable native controls/links, visible focus, no keyboard trap                   |
| 320 and 1280 CSS pixels                               | readable content/controls without horizontal page overflow                         |
| Console through initial/valid/invalid/no-match/repeat | no unexpected JavaScript errors                                                    |

## Planned invalid-path trace check

How I will verify that an invalid nickname restores all three without calling query search: require a nickname submission

This is one shared test plan for the capstone. Do not create another test report, rerun completed Week 6 tests, add a required Clear-button case, or fabricate observed results for preparation credit.

[Back to README](README.md).
