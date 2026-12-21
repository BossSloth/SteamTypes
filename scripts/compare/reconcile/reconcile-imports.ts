import { Node, SourceFile } from 'ts-morph';

export function reconcileImports(targetFile: SourceFile, sourceFiles: readonly SourceFile[]): void {
  const sourceImports = sourceFiles.flatMap((file) => file.getImportDeclarations());
  if (sourceImports.length === 0) {
    return;
  }

  const missingNames = new Set<string>();
  // Only import names still referenced after reconciliation.
  targetFile.forEachDescendant((node) => {
    let name: Node;
    if (Node.isTypeReference(node)) {
      name = node.getTypeName();
    } else if (Node.isExpressionWithTypeArguments(node)) {
      name = node.getExpression();
    } else if (Node.isTypeQuery(node)) {
      name = node.getExprName();
    } else {
      return;
    }

    while (Node.isQualifiedName(name) || Node.isPropertyAccessExpression(name)) {
      name = Node.isQualifiedName(name) ? name.getLeft() : name.getExpression();
    }
    if (Node.isIdentifier(name) && (name.getSymbol()?.getDeclarations().length ?? 0) === 0) {
      missingNames.add(name.getText());
    }
  });

  for (const sourceImport of sourceImports) {
    const { moduleSpecifier, isTypeOnly, defaultImport, namespaceImport } = sourceImport.getStructure();
    const namedImports = sourceImport
      .getNamedImports()
      .filter((specifier) => missingNames.delete(specifier.getAliasNode()?.getText() ?? specifier.getName()))
      .map((specifier) => specifier.getStructure());
    const missingDefault = defaultImport !== undefined && missingNames.delete(defaultImport) ? defaultImport : undefined;
    const missingNamespace = namespaceImport !== undefined && missingNames.delete(namespaceImport) ? namespaceImport : undefined;
    if (namedImports.length === 0 && missingDefault === undefined && missingNamespace === undefined) {
      continue;
    }

    const existingImport = targetFile.getImportDeclaration(
      (declaration) =>
        declaration.getModuleSpecifierValue() === moduleSpecifier
        && declaration.isTypeOnly() === (isTypeOnly ?? false)
        && declaration.getNamespaceImport() === undefined
        && (missingDefault === undefined || declaration.getDefaultImport() === undefined)
        && missingNamespace === undefined,
    );
    if (existingImport !== undefined) {
      existingImport.addNamedImports(namedImports);
      if (missingDefault !== undefined) {
        existingImport.setDefaultImport(missingDefault);
      }
    } else {
      targetFile.addImportDeclaration({
        moduleSpecifier,
        isTypeOnly,
        defaultImport: missingDefault,
        namespaceImport: missingNamespace,
        namedImports,
      });
    }
  }
}
