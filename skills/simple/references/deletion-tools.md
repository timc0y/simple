# Deletion tools

## Boundary

Tools find candidates; repository reality determines whether deletion is safe.

## JavaScript and TypeScript

Use an existing repository installation of Knip to find unused files, exports and dependencies. If absent and deletion is substantial, propose adding it as a development dependency; never silently download or install it.

Procedure:

1. Run Knip before changing anything and keep the baseline.
2. Classify each finding as unused, dynamic, public, generated, configured or unknown.
3. Delete one coherent ownership boundary at a time.
4. Run Knip again.
5. Type-check, build and test independently.
6. Configure genuine dynamic entry points.
7. Do not suppress unexplained findings.

Knip is not authority. Check before deletion:

- package exports;
- scripts;
- reflection;
- configuration;
- fixtures;
- generated code;
- downstream imports.

## Other proof surfaces

- Use the language compiler or type checker after source deletion.
- Use package/build graphs to expose real dependency direction.
- Use a cycle detector only when cycles are an observed repair problem.
- Use duplication reports to locate repeated knowledge, not merely repeated syntax.
- Use an AST when a broad edit must distinguish syntax from strings/comments.
- Search public exports and downstream repositories before removing compatibility.
- Test behaviour through the owning interface rather than deleted implementation details.

Prefer checks already owned by the repository. Add a dependency only when repeated evidence is worth installation, configuration and maintenance cost.
