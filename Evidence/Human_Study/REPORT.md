# Timed review study: three volunteers

Analysis and text written with AI assistance (Claude). Data: the six exports in this folder, unchanged (checksums in `SHA256SUMS`).

## Question

Do highlighted suggestions change the time and accuracy of picking repeated payments from a short list?

## Method

* Instrument: `Review_Study.html` as published at commit 92c4622, which predates the invoice separator fix. Its invoice codes are all of the form FA-nnnn, which the fix does not change.
* Participants: three. Cristian, who provided the exports, confirms they were three different volunteers. The files carry random session IDs and no timestamps, so they cannot show this.
* Each session: eight newly generated 18-row lists, four manual and four assisted, in a fixed alternating pattern. Two sessions started manual and one started assisted.
* Task: select the later row of each of two repeated payments, matching supplier, invoice code and amount.
* Assisted condition: the rows to be selected were highlighted by the app's repeat rules. It does not test the Isolation Forest or the hybrid.
* Timing: from opening a list to submitting it, including reading, scrolling and selection.

Recompute everything with `node Evidence/Human_Study/analyze.cjs` from the project folder. It checks the CSV files against the JSON files and rebuilds each answer key from its seed.

## Results

| Measure (12 lists per mode) | Manual | Assisted |
| --- | ---: | ---: |
| Mean time per list | 9.19 s | 5.08 s |
| Median time per list | 10.22 s | 4.34 s |
| Planted repeats selected | 3 of 24 | 24 of 24 |
| Fully correct lists | 0 of 12 | 12 of 12 |

| Session | Manual mean | Manual repeats | Assisted mean | Assisted repeats |
| --- | ---: | ---: | ---: | ---: |
| Pfd49495e23b7e483 | 8.09 s | 0 of 8 | 4.99 s | 8 of 8 |
| Pa11bc0e0809f53d9 | 6.33 s | 2 of 8 | 4.23 s | 8 of 8 |
| P9559c6118f4f2cd1 | 13.17 s | 1 of 8 | 6.00 s | 8 of 8 |

The mean time with suggestions was 44.8% lower.

## Discussion

**The 44.8% is not a productivity saving.** No manual list was fully correct. Picking two rows of 18 at random would select about 2.7 of the 24 repeats on average; the volunteers selected 3. The manual times therefore do not measure how long a correct manual review takes.

One session (Pa11bc0e0809f53d9) selected rows 17 and 18 in all four manual lists. The data do not show why, or whether the other manual answers followed a search.

The assisted result shows that the volunteers selected the highlighted rows. Because the highlights matched the answer key in every list, it says nothing about how reviewers handle wrong or missing suggestions.

## Limitations

* Three volunteers and 24 lists. No statistical inference is made.
* Accuracy differed between modes, so times cannot be compared at equal quality.
* Synthetic lists with a known number of repeats. No real invoices and no professional reviewers.
* One interruption was recorded (session Pfd49495e23b7e483). The app discards the interrupted attempt's time and answers and issues a new list. The export does not say which list it was.
* Practice: Cristian reported that practice rounds were skipped. The exports record `practice: false`, which in this app means the practice stage was finished, and the app requires a correct practice answer before timed lists. This disagreement is unresolved.
* Recruitment, relationship to the student, devices, supervision, dates and the spoken instructions were not recorded.

## Conclusion

This study does not support a time-saving claim. The economic figures in the project remain assumptions. A further study needs manual reviews that are mostly correct, for example with an explained and checked practice round, no limit on time, and suggestions that are sometimes wrong. Report it alongside this one, not in place of it.
