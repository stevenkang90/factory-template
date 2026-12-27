# Evidence artifacts

Verification reports and artifacts live here, one folder per work item:

```
.factory/evidence/
└── WI-042/
    ├── verification-report.md      # pass/fail per acceptance criterion
    ├── screenshots/                # named per state: home-empty.png, trip-error.png
    ├── recordings/                 # E2E / journey runs
    └── logs/                       # test output, run logs
```

- Artifacts are committed (or linked from the status update if too large for the repo).
- Every artifact is referenced from the verification report and from a status update.
- Never edit an artifact after the fact — post a new one and note the supersession.