# Testing

Last full run: 27 December 2026, on Linux with Node 22.24, MySQL 8.0.46 and Chrome. It has not been run on Windows yet.

| Check | Result |
|---|---|
| Lint, type check, build | Pass |
| `npm test`: rules and API | 143 passed |
| `npm test`: room lists and floors | 15 passed |
| `npm run test:e2e`: browser journeys | 12 passed |
| `npm audit` | 0 known vulnerabilities |

Every status change, allowed and blocked, is tested for every role. Every API route is tested with no login, each role, and bad input where it takes any. The browser tests start at 360px wide. They also check finished screens for sideways scrolling and for WCAG 2.2 A and AA problems that axe can find. Axe finds only some problems, so a person should still test with a screen reader.

## Test table

"API" tests are in `server/test`, "browser" tests in `e2e/journeys.spec.ts`. Search a file for the ID to read the exact steps.

| ID | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|
| T01 | API: sign up with role = admin | Account is still a student | Saved as student | Pass |
| T02 | API: 5 wrong passwords, then the right one | Attempts are limited | 429 on the 6th | Pass |
| T03 | API: every route without a cookie. Browser: open 3 pages | Blocked | 401, and the login page | Pass |
| T04 | API: student sends verify | 403 | 403 | Pass |
| T05 | API: staff open, change and list another category, and open its photo | Blocked | 403, and not in the list | Pass |
| T06 | API: another student closes a resolved complaint | 403 | 403 | Pass |
| T07 | API and browser: staff read the details, list and notifications | No reporter name | No name, email or user id | Pass |
| T08 | API: Open to Resolved | Blocked | 409, still Open | Pass |
| T09 | API and browser: resolve without a photo | Blocked | 400, note kept in the form | Pass |
| T10 | API: reporter closes twice | Closed, +5 once | Closed, +5 once | Pass |
| T11 | API: reopen, fix, close | +5 only once in total | One +5 | Pass |
| T12 | API: two "Me too" at once | One support | One support | Pass |
| T13 | API: "Me too" on own complaint | Blocked | 403 | Pass |
| T14 | API: 10th supporter joins, and 4 join at once | +15 once | +15 once | Pass |
| T15 | API: 10th leaves and joins again | No second +15 | No second +15 | Pass |
| T16 | API: 10 supporters, then verify | +20 and +15 | +20 and +15 | Pass |
| T17 | API and browser: two staff update together | One succeeds, one gets 409 | 200 and 409, with "Please refresh" | Pass |
| T18 | API: verify sent twice at once | +20 once | +20 once | Pass |
| T19 | API: 5th and 6th sent together | 6th blocked with a clear message | One saved, one 429 | Pass |
| T20 | API: clock at 11:50 pm, 11:59 pm and 12:01 am in India | Resets at the right time | Blocked at 11:59, allowed at 12:01 | Pass |
| T21 | API: deadline passes, job runs twice at once, then again | One notification each | One each | Pass |
| T22 | API: 7 days pass, job runs twice at once | Sent to admin review once | One review | Pass |
| T23 | API: fake, appeal, accept | Points return to the earlier total | -20, then 0 | Pass |
| T24 | API: text file named photo.jpg | Rejected | 400 | Pass |
| T25 | API: file of 5 MB + 1 byte | Rejected with a clear message | 413 | Pass |
| T26 | API: photo with GPS data | Saved file has no GPS data | No EXIF data at all | Pass |
| T27 | API and browser: script and image tags in a description | Shown as plain text | Shown as text, nothing ran | Pass |
| T28 | API: 4 injection texts in search | Treated as normal text | 0 results, no error | Pass |
| T29 | Browser: go offline and submit | Error shown, typed text kept | Error shown, text and photo kept | Pass |
| T30 | Browser: student, staff and admin journeys at 360px | No sideways scrolling | None | Pass |

## Speed with 5,000 complaints

Measured with `npm run db:load -w server`: 50 requests each, one at a time, on a 2-core Linux machine. Your computer will give different numbers.

| Request | Typical (ms) | 95% faster than (ms) |
|---|---|---|
| Student home, not fixed | 8.7 | 12.1 |
| All complaints, page 1 | 8.2 | 16.6 |
| All complaints, last page | 23.8 | 31.2 |
| Search "projector" | 25.0 | 31.6 |
| Staff work queue | 10.6 | 14.3 |
| Admin, overdue | 11.8 | 17.1 |
| Similar complaints | 6.4 | 9.9 |
| Complaint details | 5.9 | 7.6 |
| Admin summary | 20.2 | 28.5 |

No slow queries needed fixing.

## Problems found by testing, now fixed

- MySQL 8 refused the app's first login because of a security setting. It is now allowed only for a local or private database.
- Closing a dialog lost the keyboard position.
- The spoken names of "Me too" and "Alerts" did not match their visible text.

- A building's label could move out of the 3D picture, where it could not be pressed.
- Some buttons and tags were hard to read after the colour change.

## Not tested

- Windows, real phones, Safari and Firefox
- A real email server
- Docker, HTTPS and the live deployment
- GitHub Actions, because the project is not on GitHub yet
- Many people using the app at the same moment
