# MAVARI implementation instructions

This repository implements MAVARI Creative Studio.

- Read the relevant files under `blueprints/` before changing code.
- Treat `blueprints/ai/39_CLAUDE_CODE_WORKFLOW.md` and
  `blueprints/ai/40_IMPLEMENTATION_CHECKLIST.md` as the agent entry points.
- Treat `MAVARI Design System.zip` as the visual source of truth.
- Never invent layouts, services, content, components, spacing, typography, or animation.
- Use Agata for headings and Geist for body and interface text.
- Preserve the approved design tokens and square architectural form language.
- Prefer Server Components; use Client Components only for required interaction or motion.
- Never publish fictional content from the Claude Design export.
- Keep secrets server-only and do not log enquiry content.
- Run formatting, lint, typecheck, and the production build before handoff.
