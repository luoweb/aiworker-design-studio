# Publishing and getting listed

Runbook for shipping AiWorker Design Studio and getting it into the AiWorker
extension directory.

**Data as of 2026-10-14; links below are the historical OpenChamber-era URLs.**
This extension now targets AiWorker ≥ 2.8.0 (`aiworker` manifest key and SDK
`@aiworker/sdk@2.8.1`). The directory and submission process were run by the
OpenChamber maintainers and can change without notice — re-check the sources
before you act on them. For this local instance, install the folder directly via
Settings → Extensions (or `POST /api/guests` with `{"path": "..."}`).

## 1. Publish the repository on GitHub

Push the repository to GitHub and give it the topics below so people and the
maintainers can find it:

`openchamber`, `openchamber-extension`, `design`, `design-system`

Set the repository **description** (the one line under the repo name) to lead
with what it is for, not with the technology:

```text
Open, local alternative to Claude Design — point at your running app in the chat
and let the agent change it. An extension for AiWorker.
```

Keep the README's first screen doing the same job: title, one sentence naming the
open/local alternative, the hero screenshot, and only then installation. That
first screen is what a visitor and a directory reviewer judge the project on.

## 2. No npm publish is needed

AiWorker installs an extension from a **git URL, a folder, or a `.zip`** — not
from the npm registry. The extension is a folder AiWorker copies and runs; no
package is fetched from npm.

This is also how updates work: for a git install, **bump `version` in
`package.json` and push**, and AiWorker offers the update the next time the
user opens Settings → Extensions. Ship the **built** files (`panel/main.js`,
`service/main.js`) in the commit — AiWorker never compiles extension code and
does not copy `node_modules` or TypeScript sources.

Remember to commit the rebuilt `panel/main.js` and `service/main.js` with every
source change (see CONTRIBUTING.md).

## 3. Tag releases when shipping a ZIP

If you distribute a `.zip` instead of a git URL, tag the release so people can
find a fixed version:

```bash
git tag v0.1.0
git push origin v0.1.0
```

Folder and zip installs do **not** auto-update; a git install does.

## 4. Request the directory listing

The directory lives at <https://openchamber.dev/extensions/>. Admission is
**manual, by the maintainers**, and is **not guaranteed** — the criteria are
theirs, not ours. To ask, email `feedback@openchamber.dev` with the subject
`AiWorker extension for the directory` and this body:

```text
Extension name: AiWorker Design Studio
Repository URL: https://github.com/lastonoga/openchamber-design-studio
Category: Tools
What it does: A design harness for AiWorker. It brings your running app into
the chat as a live browser you can point at, and turns what you click into chat
references, so the agent changes the design while you watch. It ships Design
Mode, a live preview window, Cmd/Ctrl-click pick → chat reference, a
per-project harness plugin, a DESIGN.md / tokens.css preset catalog, project
scaffolding, and a .design-studio.json project config.
```

`Category` is one of `Tools`, `Usage`, `Themes`.

## 5. Reference docs

- Build an extension: <https://docs.openchamber.dev/sdk/>
- Install and update extensions: <https://docs.openchamber.dev/extensions/>
- Host API: <https://docs.openchamber.dev/sdk/host/>
- UI kit: <https://docs.openchamber.dev/sdk/ui/>
