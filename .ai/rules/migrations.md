---
paths:
    - 'database/migrations/**'
---

# Migrations

## Migration ownership and reversal

Leave migrations provided by third-party packages untouched. Do not define a `down()` method in project-owned migrations.
