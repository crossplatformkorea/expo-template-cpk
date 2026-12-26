---
name: upgrade-game-model
description: "Run expo-template-cpk's full upgrade pass after a new AI model ships: check the Expo SDK, React Native, cpk-ui and kstyled versions, re-read the template, its guides and its checks, prove and fix defects, repeat until two rounds are clean, then merge and release. Use when asked for upgrade-game-model, when a new model is out, or to go over the whole repository again."
---

# Upgrade Game Model

A stronger model finds defects the previous one missed. Run this once per new
model over the whole repository, not a diff. The name is shared with the
maintainer's other projects; there is no game or model code here to look for.

Finished means proven fixes, merged and released to npm, with the repository on a
clean, up-to-date `main` and no branches left over. A list of ideas is not
finished. `$loop-enhance` is the other pass: it uses the project as its users do,
at any time.

## Authority

Invocation authorizes edits, commits, one topic branch, one PR, its squash merge
when every check is green, and the npm release in section 7. Keep working through ordinary
choices and record them in the PR. These still need the maintainer:

- a new library, service or example screen: every created app gets it;
- dropping a platform, a language or the oldest supported Node version;
- announcements, new issues, and work that belongs to someone else's open PR.

## 1. Take Stock

1. `git status`, stashes and branches first. Someone may be halfway through
   something: do not delete, stash or commit work you did not make, and use a
   separate worktree when the checkout holds any. Then fetch and create a
   `chore/<kebab-case>` branch from `origin/main`.
2. Read `README.md`, `AGENTS.md` and `CONVENTION.md`, `.github/workflows` and the last release notes. They outrank
   this file where they disagree; then correct this file.
3. Read the previous pass: merged PRs whose body names this skill, with what they
   left open. Then open issues, open PRs, security alerts and failed runs on
   `main`. A macOS job that never got a runner is not a defect.
4. Run the checks in section 6 and keep the results. Fix what already fails first.
   A check that cannot run here is unverified, not passed.

## 2. Check Versions

Read the vendors' own release notes since the version in the repository. A search
summary or memory is not a source.

| What | Declared in |
| --- | --- |
| Expo SDK, React Native, React, expo-router | `package.json`, and the versions named in `README.md` |
| cpk-ui, kstyled, babel-plugin-kstyled | `package.json` |
| TypeScript, ESLint, Jest, Testing Library | `package.json` |
| Node, Bun, GitHub Actions | `.github/workflows` |

For each: current version, latest stable, what it breaks, and one decision.

- **Take it** when users keep their minimum versions and all checks pass. Change
  the pin, lock file, CI, examples and guides together.
- **Ask first** when it raises a user's minimum version, or is a new major of
  something users see. Prepare the migration note.
- **Hold it** when something upstream blocks it, and name the blocker beside the
  pin. Check every existing hold: the blocker may be gone.

Move the Expo SDK with `expo install --fix` and `npx expo-doctor`, not package by
package. Run `bun audit`: a report inside Expo's own tools waits for Expo, since an
override here would land in every created app.

## 3. Audit

Give one independent read-only auditor each area, all at once, with the commit but
not your suspicions. Where the host has no subagents, take them one after another.

| Area | Look for |
| --- | --- |
| `app`, `src`, `assets/langs`, `public` | Broken states, wrong theme on the first frame, missing translations, leftovers of ours |
| `app.config.ts`, `config.ts`, `babel.config.js`, `metro.config.js`, `.env.sample` | A value that is empty, wrong for another app, or read before it is set |
| `README.md`, `AGENTS.md`, `CONVENTION.md`, `GEMINI.md` | A command or rule that does not match the code |
| `package.json`, `.npmignore`, `gitignore` | A package nobody uses, a peer conflict, a file that is missing from or should not be in the created app |
| `.github`, `scripts`, `test` | A check that cannot fail, a test that passes with the source broken |

Ask for defects with proof: `file:line`, the exact steps that trigger it, the wrong
result, why no other guard prevents it, the smallest fix and the test to add. "No
defects found" is a valid result. Also ask them to break the source on purpose:
tests that still pass are too weak.

Check every finding yourself. Drop what cannot be reproduced, what the docs state
as a decision, and matters of taste. A bug in one place is usually a class:
every screen, both languages, all three platforms and each package manager.

## 4. Fix

- Write the test first and see it fail on the old code. For code no test reaches,
  record what you ran instead.
- Fix the cause with the smallest change that keeps the public API. Check that a
  fix does not undo something done on purpose (`git log -S`).
- Subagents leave changes uncommitted. Read the whole diff yourself; their report
  is not proof.
- Improve as well as repair: clearer errors, shorter guides, missing tests, dead
  files removed after a search proves nothing uses them. Skip a change that nobody
  would notice.

## 5. Repeat Until Clean

After each batch rerun the checks for the touched paths and audit again with fresh
auditors, since one that saw the first version defends it. Change the angle each
round:

1. each area from the files;
2. the complete diff, only for what it removed, narrowed or broke;
3. a created app from the first command to a release build on iOS, Android and web;
4. the same with npm, bun, pnpm and yarn, on the oldest and newest supported Node;
5. the PR's own claims, each proven again at the head commit.

Stop after two consecutive full rounds with nothing to fix. Do not invent findings
to fill them.

## 6. Checks

```sh
bun install --frozen-lockfile
bun run typecheck && bun run lint:all
bun run test                      # not `bun test`, which starts Bun's own runner
bun run build:web
bash scripts/check-template.sh    # creates an app with npm, the way users do
```

Then use it: an app created from the packed template, running on web, one iOS simulator
and one Android emulator.

## 7. Ship

Before the merge, in the PR:

- Do not bump the version by hand: the release does it.
- kstyled and cpk-ui are released before this template. If one of them is about to
  release, wait for it and take its new version.
- Correct this file where the run showed a wrong or missing step. What only shows
  after the merge gets a small PR of its own.

Then:

1. Open one PR and name this skill in its body, so the next pass finds it. List the
   fixes by effect on a user, the version table, and what stays unverified.
2. When the checks are green, read the review comments and fix the real ones. If
   the review bot is rate limited, say so and read the diff once more yourself.
3. Squash merge with `--delete-branch` and `--match-head-commit <sha>`. Never skip
   hooks and never turn on auto-merge.
4. When nothing changed that users install, skip the release and go to section 8.
5. Otherwise run `publish.yml` with `version=patch`, `minor` or `major`: it bumps, tags
   and publishes by itself.
6. Confirm it from outside: `npm view expo-template-cpk version`, then
   `npx create-expo-app@latest check-app --template expo-template-cpk` in an empty folder,
   and start that app. npm can show the old version for several minutes; never publish
   twice.

## 8. Finish

1. Close your own or a bot's PRs that the merge replaced, and issues that the release
   fixed, each with a short comment that names the version. Somebody else's PR is the
   maintainer's decision.
2. Delete this pass's branch here and on GitHub. Delete another leftover branch only
   when its tip now is the head commit of its merged PR
   (`gh pr view <branch> --json state,headRefOid`). Leave every other one and name it
   in the report.
3. Stop the servers, simulators and browser tabs you started, and remove temporary
   folders and your worktree. Return to `main` and fast-forward it: `git status` is
   clean and `HEAD` equals `origin/main`. A checkout that held someone's work before
   you came stays exactly as it was; say so in the report.
4. Report in the language of the request: what got better and why it matters,
   the released version with its link, what was not verified, and what waits for a decision.

## Lessons

- **Install with npm, not only bun.** 1.4.0 passed every check and could not be
  installed: npm stops at a peer conflict that bun lets through.
- **The created app is the product.** npm drops `.gitignore`, and `create-expo-app` writes
  files of its own. Look at the created folder, not at this one.
- **Never edit `bun.lock` by hand or stop `bun install` halfway.** Half a `node_modules`
  looks like failing tests.
