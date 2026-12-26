---
name: loop-enhance
description: "Go round expo-template-cpk again and again, each round as a different person who starts an app from it (npm user, first-screen builder, phone user, translator, someone preparing a store build, a coding agent), find what is broken, awkward or missing, check that it was not intended, fix its cause and prove it. Use when the user runs loop-enhance with or without a number, or asks to keep going round the template to repair and improve it. Default ten rounds."
---

# Loop Enhance

One round uses expo-template-cpk the way one real person does, notices what stops or slows
them, fixes the cause and uses it again. The maintainer should never be the first
to hit a guide that does not work or an error that explains nothing. Nor should a
round "repair" something that was built that way on purpose.

`loop-enhance 3` runs three rounds and no number runs ten, continuing after the
last round in the log. `loop-enhance 5 from 1` starts at a chosen round.
`$upgrade-game-model` is the other pass: once per new model, over versions and a
read of all the code.

## Authority

Invocation authorizes edits, tests, local runs and local commits on the skill's
own branch. Push, PR, merge and release only when the request says so, through
sections 7 and 8 of `$upgrade-game-model`.

These wait for the maintainer, written up as a proposal while the rounds go on:

- a new library, service or example screen: every created app gets it;
- dropping a platform, a language or the oldest supported Node version;
- announcements, new issues, and work that belongs to someone else's open PR.

## Prepare

1. Fetch. When the log shows an interrupted run, go on in its branch and worktree.
   Otherwise start a new `chore/<kebab-case>` branch from `origin/main`. If the checkout holds
   someone's unfinished work, leave it alone and use a separate worktree.
2. Read `README.md`, `AGENTS.md` and `CONVENTION.md`.
3. List the open PRs and issues, so no round redoes work in flight.
4. Open the log, `tmp/loop-enhance/log.md` in the main checkout (Git ignores it;
   `git worktree list` shows the main checkout first; update an old `main` there). Read what earlier runs
   tried, left for later and asked, and the maintainer's answers.

Write to the log after every step, so an interrupted run resumes from it: branch
and worktree, round, person, what was run, each finding with its verdict, the fix
and its proof, what is left.

## Who Plays Each Round

After round 8 start again at the top, and give the person another task than last
time.

| Round | Person | What they do in one visit |
| --- | --- | --- |
| 1 | Someone starting an app with npm | Create an app from the packed template in an empty folder as the README says, install, start it, and see the first screen |
| 2 | Someone starting with bun, pnpm or yarn | The same with another package manager, one per visit, then every command in the README's list |
| 3 | First-screen builder | Add a screen with a form, a list and an API call, following only `AGENTS.md` and `CONVENTION.md` of the created app |
| 4 | Phone user | Run the created app on one iOS simulator and one Android emulator: rotate, dark mode, large text, no network, close and open again |
| 5 | Translator | Switch the device between Korean, English and a language the app does not have. Every text, permission dialog and store name |
| 6 | Developer going to the store | Rename the app, change scheme and package names, set `.env` and `STAGE`, run `expo prebuild` and a release build. Nothing of ours is left in it |
| 7 | Developer who updates | Take an app made from the previous release to the current Expo SDK with Expo's own tools |
| 8 | Coding agent and maintainer | Do one task with only the created app's agent files, then take five leads others left behind |

Always play in a created app, never in this repository: `bash scripts/check-template.sh`
shows how to make one. What works here can still be missing there, because npm leaves
files out.

Round 8 finds its leads here. A hit is a lead, not a finding:

```sh
# Jobs that fail on main, and source files that keep getting fixed
gh run list --branch main --status failure --limit 60 --json workflowName \
  --jq 'group_by(.workflowName) | map("\(length) \(.[0].workflowName)")[]'
git log --since='6 months ago' -E --grep='^fix' --name-only --format= -- app src scripts test |
  sed '/^$/d' | sort | uniq -c | sort -rn | head -10
# Workarounds and skipped tests
git grep -nIiwE 'workarounds?|work around|FIXME|HACK|TODO|until [a-z]+ (ships|fixes|supports|lands)' -- app src scripts test
git grep -nIwE '(it|test|describe)\.(skip|todo)|@Ignore|XCTSkip' -- app src scripts test
# Dropped attempts, and issues closed without a fix
gh pr list --state closed --search 'is:unmerged -author:app/dependabot'
gh issue list --state closed --search 'reason:"not planned"'
```

## One Round

1. **Use it.** Really run the thing; reading the code is not a round. What this
   machine cannot run is unverified, never passed.
2. **Look.** Write down each place where the person had to stop, guess, search
   elsewhere, or got a wrong result. Ask:

   | Ask | It is wrong when |
   | --- | --- |
   | Do I know what to do next? | a step is missing, out of date, or two pages disagree |
   | Does the error help? | it does not name what failed and what to change |
   | Is it needed? | a setting, step, file or paragraph serves nobody |
   | Is anything of ours left? | our name, ID, address or account shows up in the user's app |
   | Would I keep this file? | a new app has to delete it first |
   | Is it the same everywhere? | iOS, Android and web differ, or one package manager fails |

3. **Ask whether it is intended**, as the next section says, before any edit that
   changes behavior or removes a fact, step or caveat from a guide. Clearer
   wording or an added test needs no such check.
4. **Fix the cause**, worst first. Ask which rule let it happen and look for the
   same fault everywhere else: every screen, both languages, all three platforms and each package manager. Fix them together, and change the
   guide with the code.
5. **Prove it.** Repeat the step that failed, on what you just built and not on an
   older package or server. A code fix has a test that fails on
   the old code. Run the checks below that cover the touched paths.
6. **Teach it.** A fault no check caught gets a test or an audit. A request the
   maintainer had to repeat gets a rule in `CONVENTION.md`, or a check in `scripts/check-template.sh`. A limit that still stands
   gets its blocker named beside the code.
7. **Commit** that one fix with what it teaches, alone and with its reason, so it can
   be taken back alone.

A round is over when its person finished the task or was blocked, and everything
written down has a verdict. What does not fit goes to the log for the next visit.

A round with nothing to fix is a good round: log what was used and go on. Never
invent a finding, restyle working code, or undo an earlier round's fix. When two
findings conflict or a fix fails twice, leave that item and report it.

## Is It Intended?

Odd is not the same as wrong. Find out why it is that way:

```sh
git log -S'<the exact code>' --format='%h %cs %s' -- <file>   # who added it, and when
gh pr list --state all --search '<commit hash>'               # what the PR said
```

Then read the comment beside it, the tests that pin it, the guides, the release
notes, the issues that name it and the log. When the reason is an upstream bug or
a vendor's rule, read the vendor's current page or source too. Decide:

| What the search shows | What to do |
| --- | --- |
| It loses something the user saved, or it breaks what its docs promise and a test, a release note or the vendor confirms the docs | Fix it |
| It was decided, and the reason holds | Leave the code. If the reason was hard to find, write it beside the code |
| It was decided, but the reason is gone | Run the very case it was made for without it, then fix it. If that cannot run here, ask |
| Current `main` already solves it, or the lead was wrong | Drop the lead and log why |
| Its docs and code disagree and nothing says which is right, or nobody wrote why | Leave the code. Ask: what you saw, the change you would make, and what it could break |

A question does not stop the run: log it and go on. An existing test that fails
after a fix is a sign of intent. Change what it expects only when our docs or the
vendor prove it wrong, and name it in the report.

Decided already, so do not "repair" these:

- No `overrides` in `package.json`: they would land in every created app.
- `gitignore` is a copy of `.gitignore`, because npm never packs the real one. Lines
  under "Only in this repository" are the only difference.
- `.claude`, `.codex`, `tmp` and `scripts` are not published. `AGENTS.md`, `CLAUDE.md`,
  `GEMINI.md` and `CONVENTION.md` are: write them for the user's app.
- No state library. The providers are examples.

## Checks

```sh
bun install --frozen-lockfile
bun run typecheck && bun run lint:all
bun run test                      # not `bun test`, which starts Bun's own runner
bun run build:web
bash scripts/check-template.sh    # creates an app with npm, the way users do
```

## Stop

Stop when the requested rounds were played. If the last one changed something,
play that person once more on what it touched. A round blocked by a missing device
or account counts only for the part that ran.

1. Correct this file where a round showed a wrong or missing step, and commit it.
2. Run every check above over the branch.
3. Have a fresh reviewer, a subagent where the host has one, read the final diff
   without your reasons and list every behavior and fact it changes, removes or
   narrows. Take back each one the log cannot justify.
4. Stop the servers, simulators and browser tabs you started, and remove temporary
   folders, but keep the log. With no commits, remove the worktree if you made one,
   then delete the branch; a checkout you switched goes back to `main`. Otherwise
   leave the branch for the maintainer, unless the request said to ship it.

Report in the language of the request: what got better for whom, one line per
round; every behavior that changed; the questions about intent; what is
unverified; the proposals that wait; and the branch name.
