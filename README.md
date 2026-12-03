# vk-demo-todo

A small to-do app used to demonstrate **[Vibe Kanban](https://github.com/BloopAI/vibe-kanban)**, an open-source tool that runs several AI coding agents in parallel. Each task gets its own git worktree and branch, and a human reviews every change before it merges.

This repo goes with our in-class tech presentation on Vibe Kanban.

- **Demo video:** https://mediaspace.umn.edu/media/t/1_honiapab
- **Team:** Raghav Mundada · Krivan Semlani · Brian Po-Wen Weng
- **Course:** CSCI 4821, Fall 2026

## What the demo shows

The app started out deliberately missing three features. Each one was given to a coding agent as a separate task in Vibe Kanban, and all three ran **at the same time**:

| Task | Prompt given to the agent |
| --- | --- |
| Dark mode | Add a dark-mode toggle button to the header. Remember the choice in localStorage. |
| Search filter | Add a search box above the list that filters tasks as you type (case-insensitive). |
| Clear completed | Add a "Clear completed" button below the list that removes all checked tasks. Hide it when nothing is checked. |

For each task, Vibe Kanban:

1. Created an isolated **git worktree on its own branch**, so the agents never touched each other's files or `main`.
2. Ran the agent and streamed its work into the conversation panel.
3. Let us **review the diff** and leave inline comments. For example, on the dark-mode change we asked the agent to *"use CSS variables for the colors instead of hard-coding them"*, and it revised the code.
4. Let us test the result in its **built-in browser preview**, including a mobile viewport.
5. Opened a **pull request** only after we approved the changes.

You can see the result in this repo's history: the initial commit, then one branch and PR per feature (see **Pull requests** and `git log --graph`).

## Run the app

Requires [Node.js](https://nodejs.org/) 18 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Try the demo yourself

1. Sign in to a coding agent you already use (for example, run `claude` once for Claude Code).
2. Check out the starting point: `git checkout <initial-commit>` (the first commit in the history), then create a branch from it.
3. Run `npx vibe-kanban`. It starts a local server and opens in your browser.
4. Add this folder as a project, then create one workspace per task using the prompts above.
5. Review the diffs, comment, preview, and create PRs.

Note: Vibe Kanban's company (bloop) shut down in April 2026. The tool continues as a community-maintained open-source project and runs fully locally.

## Tech

- [Vite](https://vitejs.dev/) + vanilla JavaScript, HTML, and CSS
- No backend: tasks are saved in the browser's localStorage

## Credits

- Vibe Kanban by [BloopAI](https://github.com/BloopAI/vibe-kanban) (Apache-2.0)
- Demo app written for this presentation
