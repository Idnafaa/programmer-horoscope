# Candidates — Funniest One-Line Programmer Horoscope

Gate: /output/entry.txt UTF-8, 1–159 characters (verified from RULES.txt and
requirements — the bounty title says "under 160", the sealed gate is 159).

Judge criteria, in order:
1. A one-line horoscope for a programmer, star-sign / forecast framing,
   coding work at its centre.
2. Makes a working developer laugh out loud: surprise, a sharp turn, or a
   truth that stings, rather than a labelled pun.
3. Fresh: avoids worn horoscope phrases and stock programmer material —
   the brief explicitly names "it works on my machine", 404, coffee, and
   "have you tried turning it off and on" as stock to avoid.
4. Horoscope voice: second person, a forecast about the days ahead, one
   line, no setup followed by an explainer.
5. Belongs to real developer life: standups, deploys, code review, on-call
   pages — true without jargon being spelled out.

## Candidates

1. "Venus aligns with your on-call rota this week: a 3 a.m. page will reveal the bug is the 'temporary' fix you shipped in March and swore you'd revisit." (149 chars)
2. "Mercury retrogrades through your sprint board: this week you will close nine tickets, open eleven, and call the difference 'velocity' in standup." (145 chars)
3. "As Jupiter enters your pull request, a senior will approve with 'LGTM' the change he made you rewrite three times last week, word for word." (139 chars)
4. "The moon is in your deployment window: deploy after lunch on Friday and you will meet, by name, every user your error handling forgot." (134 chars)
5. "Saturn crosses your standup this week: you will say 'no blockers' while the blocker sits beside you, nodding, wearing a lanyard." (128 chars)
6. "Your ruling planet is a flaky test: it will pass alone at midnight, fail in CI at dawn, and be called 'intermittent' until you retire." (134 chars)
7. "Neptune drifts through your backlog: a ticket marked 'quick win' in 2023 will resurface this week, older, larger, and assigned to you." (134 chars)
8. "Mars is in your code review: the nit you leave today returns Thursday as a production incident with your comment quoted in the postmortem." (139 chars)
9. "A rare alignment favours you: the legacy module no one dares touch will be touched by an intern on day two, in a commit titled 'cleanup'." (137 chars)
10. "The stars incline toward pairing: this week your rubber duck will solve in four minutes what two seniors debated for a sprint and a half." (137 chars)

## Scoring

- #1: pure horoscope opening (Venus aligns) that stays in forecast voice to
  the end; the sting is a truth every developer recognises — the temporary
  fix from March coming back on a 3 a.m. on-call page. No stock phrases.
  Strong on 1, 2, 3, 4, 5.
- #2: "velocity" in standup is sharp, but Mercury retrograde is the most
  worn horoscope phrase there is; criterion 3 penalises it.
- #3: LGTM twist is very funny and specific, but the forecast framing is
  thinner — it reads more as an office anecdote than a horoscope.
- #4: Friday deploy is real life, but Friday-deploy jokes are close to
  stock material; ending is good, not surprising enough.
- #5: "no blockers" is true and dry, but the lanyard image is odd and the
  laugh is a smile, not a sting.
- #6: flaky test as ruling planet is fresh, but three beats in one line
  dilutes the final punch.
- #7: "older, larger, and assigned to you" lands well; slightly gentler
  than #1, no sharp turn.
- #8: postmortem quoting your nit is a strong image, but the line is dense
  and the horoscope voice fades after the colon.
- #9: intern "cleanup" commit is funny and fresh, but "favours you" is
  ironic in a way that needs a beat to parse.
- #10: rubber duck is beloved but well-worn material; closer is warm
  rather than stinging.

## Winner

#1 — "Venus aligns with your on-call rota this week: a 3 a.m. page will reveal the bug is the 'temporary' fix you shipped in March and swore you'd revisit."

It sounds like a real horoscope until the last clause, keeps second-person
forecast voice throughout, centres on on-call life, avoids every stock
phrase the brief names, and saves the sting — you swore you'd revisit it —
for the final words. Length: 149 characters — inside the 1–159 gate,
verified with python len().
