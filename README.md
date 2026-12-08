# Inteliqo Sports Week 2026 · The Course

A 3D, scroll-driven running-track site for Inteliqo Sports Week (8–26 December 2026, Lahore).

## Build

```bash
python3 -I build3d/make.py
```

The build writes `build3d/index.html`.

## Preview

```bash
cd build3d && python3 -m http.server 8766 --bind 127.0.0.1
```

Then open http://127.0.0.1:8766/index.html.

## More detail

- [HANDOFF.md](HANDOFF.md): what's built, what's live, and what's next.
- [PLAN.md](PLAN.md): the roadmap. Information features come first, then light games.
