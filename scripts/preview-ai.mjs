import { readFileSync } from "node:fs";
import ts from "typescript";

// Extract the checked TSX and only its imports. No compiler or demo dependencies
// are sent to the browser, and no clipboard access requires a network request.
function buildExamples() {
  const path = new URL("../preview/ai-examples.tsx", import.meta.url);
  const source = ts.createSourceFile(path.pathname, readFileSync(path, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const imports = new Map();
  const examples = {};
  for (const statement of source.statements) {
    if (ts.isImportDeclaration(statement)) {
      const bindings = statement.importClause?.namedBindings;
      if (!bindings || !ts.isNamedImports(bindings)) throw new Error("Use named imports in AI examples");
      for (const specifier of bindings.elements) imports.set(specifier.name.text, statement.moduleSpecifier.text);
    }
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (declaration.name.getText() !== "examples" || !ts.isObjectLiteralExpression(declaration.initializer)) continue;
      for (const entry of declaration.initializer.properties) {
        if (!ts.isPropertyAssignment(entry) || !ts.isStringLiteral(entry.name) || examples[entry.name.text]) {
          throw new Error("Each AI example must have a unique quoted registry ID");
        }
        const used = new Map();
        function visit(node) {
          if (ts.isIdentifier(node) && imports.has(node.text)) {
            const module = imports.get(node.text);
            if (!used.has(module)) used.set(module, new Set());
            used.get(module).add(node.text);
          }
          ts.forEachChild(node, visit);
        }
        visit(entry.initializer);
        const lines = Array.from(used, ([module, names]) => `import { ${[...names].join(", ")} } from "${module}"`);
        examples[entry.name.text] = [...lines, "", "export function Example() {", "  return " + entry.initializer.getText(), "}"].join("\n");
      }
    }
  }
  return examples;
}

// Read public names from the same source files shipped by the registry.
function exportedNames(file, content) {
  const source = ts.createSourceFile(file, content, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const names = [];
  for (const node of source.statements) {
    if (ts.isExportDeclaration(node) && node.exportClause && ts.isNamedExports(node.exportClause)) {
      for (const entry of node.exportClause.elements) {
        names.push((node.isTypeOnly || entry.isTypeOnly ? "type " : "") + entry.name.text);
      }
    } else if (node.modifiers?.some(m => m.kind === ts.SyntaxKind.ExportKeyword)) {
      if (node.name) names.push((ts.isTypeAliasDeclaration(node) || ts.isInterfaceDeclaration(node) ? "type " : "") + node.name.text);
      if (ts.isVariableStatement(node)) names.push(...node.declarationList.declarations.map(d => d.name.getText()));
    }
  }
  return names;
}

export function buildReference(registry, isPreview) {
  const examples = buildExamples();
  const reference = {};
  for (const item of registry.items.filter(item => item.type === "registry:ui")) {
    const id = item.name;
    const path = item.files.find(file => file.type === "registry:ui")?.path;
    if (!path || reference[id] || !examples[id]?.includes(`"@/components/ui/${id}"`)) {
      throw new Error("Duplicate registry ID, missing source or missing example for " + id);
    }
    const source = readFileSync(new URL("../" + path, import.meta.url), "utf8");
    reference[id] = {
      example: examples[id], path, exports: exportedNames(path, source),
      dependencies: [
        ...(item.dependencies ?? []),
        ...(item.registryDependencies ?? []).map(url => "@dolingo/" + url.split("/").pop().replace(/\.json$/, "")),
      ],
      previewSource: isPreview(id) ? source.trim() : undefined,
    };
  }
  for (const id of Object.keys(examples)) {
    if (!reference[id]) throw new Error("Unregistered AI example: " + id);
  }
  return reference;
}
