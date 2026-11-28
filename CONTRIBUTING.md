# Contributing

Two developers (Dev A and Dev B) push to this repo at the same time. These rules keep `main` green and keep us out of each
other's way. Who owns what: [docs/TEAM_SPLIT.md](docs/TEAM_SPLIT.md). What to build next: [docs/TASKS.md](docs/TASKS.md).
The code rules (platform boundaries, kit imports, feature ids): [AGENTS.md](AGENTS.md).

## Five rules

1. **Never push to `main` and never force-push `main`.** All work arrives through a pull request.
2. **`main` is always green.** A PR merges only when CI (`pnpm check`, build, e2e) passes.
3. **Stay in your own folders** (TEAM_SPLIT.md). For a shared file, say so in chat first, keep the change small, and merge it first.
4. **Small PRs, merged often.** One plan ID (or a few close ones) per PR. A branch older than a day or two gets painful to merge.
5. **No secrets in git.** Keys go in `apps/web/.env.local` (git-ignored). See [docs/ENV.md](docs/ENV.md) and [SECURITY.md](SECURITY.md).

## One-time setup

```bash
npm i -g pnpm@12.16.1          # the version pinned in package.json (turbo needs pnpm on PATH)
git clone https://github.com/savenXD/13th-Protocol.git
cd 13th-Protocol
pnpm install
cp apps/web/.env.example apps/web/.env.local   # then fill in only the keys you need (docs/ENV.md)
pnpm check                     # must be green before you start
```

Each of us has our own local database (`.data/mongo`). We share the schema (`packages/db`), never the data.

## Daily loop

```bash
git switch main
git pull                                   # start from the latest main
git switch -c feat/module3-ai-score        # one branch per task
# ... work, commit small ...
git fetch origin
git merge origin/main                      # bring in your teammate's merged work; fix conflicts here, on your branch
pnpm check                                 # must pass before you push
git push -u origin feat/module3-ai-score   # then open a PR on GitHub
```

Use `git merge origin/main`, not rebase: it never needs a force push. After your PR is merged, delete the branch and start
the next one fresh from `main`. Don't keep working on a merged branch.

## Branch names

| Prefix | For | Example |
| --- | --- | --- |
| `feat/<module>-<short-name>` | a plan item | `feat/module1-lead-score`, `feat/module2-ig-connect`, `feat/mcp-server` |
| `fix/<module>-<short-name>` | a bug | `fix/module3-calendar-timezone` |
| `docs/<short-name>` | docs only | `docs/api-for-mcp` |
| `chore/<short-name>` | setup, config, CI, deps | `chore/framework-setup` |

Modules: `module1` (lead gen), `module2` (Instagram), `module3` (content), `module4` (analysis), `mcp`, `ai` (`packages/ai`),
`shared` (a shared file on its own).

## Commit messages

```
feat(module3): AI-ness checker scores banned phrases (3.4)
fix(module1): lead score ignores missing rating (1.6)
docs(mcp): draft request shapes for get_insights
chore(shared): add BrandProfile draft type to packages/db
```

Format: `type(scope): what changed (plan ID)`. Types: `feat`, `fix`, `docs`, `chore`, `test`, `refactor`. Present tense, under
72 characters. Put the plan ID in brackets whenever there is one.

## Pull requests

* Fill in the template (what changed, plan ID, how to test, demo or live, checklist).
* Merge with **Squash and merge**, so `main` gets one clean commit per PR.
* **Shared-file PRs:** the other dev approves before merge. Other PRs: a review is welcome, but not required during the hackathon.
* Update the plan's status table (`STREET_WOLF_FINAL_PLAN.md`, your module's rows only) and `docs/TASKS.md` in the same PR.

## When a merge conflict happens

1. On your branch: `git fetch origin && git merge origin/main`.
2. Open each conflicted file, keep **both** people's changes where both are needed, delete the `<<<<<<<`, `=======` and `>>>>>>>` lines.
3. **`pnpm-lock.yaml` conflict:** never edit it by hand. Take main's copy (`git checkout --theirs pnpm-lock.yaml`), run
   `pnpm install`, then commit the regenerated file.
4. `pnpm check`, commit, push. If a conflict is in the other person's folder, ask them instead of guessing.

Only one of us adds dependencies at a time: say so in chat before `pnpm add`, and merge that PR quickly.

## Before you push (every time)

- [ ] `pnpm check` passes locally
- [ ] No `.env*` file, token or key in `git diff --staged`
- [ ] Only your folders, plus shared files you announced
- [ ] Anything that sends or posts is behind `DRY_RUN` (on by default) and needs human approval
- [ ] Plan status row and docs updated

## Repo owner: one-time GitHub settings

Done once by the repo owner in **Settings → Branches → Add branch ruleset** for `main` (a contributor can't change this):

* Require a pull request before merging.
* Require status checks to pass: `check` (and `e2e`).
* Block force pushes. Restrict deletions.
* Leave "Require review from Code Owners" **off**: GitHub never lets you approve your own PR, so it would block every PR in
  your own folder. `.github/CODEOWNERS` still asks the right person to review automatically.
