# Known Issues & Roadmap Backlog

Honest engineering status as of `v1.0.0`:

1. **Large monolithic files**: `src/App.tsx` (~7,800 lines) and `src/game/mylife.ts` (~19,200 lines) remain large. Phase 1 established `src/core/` cleanly with full backward compatibility; incremental extraction into `src/systems/*` and `src/screens/*` is planned next.
2. **Full UI exposure of Save Slots**: `SaveManager` supports multi-slot save/load/rename/duplicate/delete/export/import and recovery history in the engine and protects the primary slot automatically. A dedicated Save Slots manager modal can be added whenever UI changes are requested (current task explicitly required keeping the existing UI unchanged).
3. **Extended content expansions**: Scaling the interaction library to 1,500+ unique entries, naming database to 1,000+ first/last names, achievements to 250+, full 13-stage tender workflow, and autonomous background NPC careers remain tracked in `DEVELOPMENT_CHECKLIST.md`.
