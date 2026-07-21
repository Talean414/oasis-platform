const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

// Monorepo support
config.watchFolders = [...config.watchFolders, workspaceRoot];
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];

// Block all nested React 19 copies — force Metro to use only the
// root node_modules/react (18.3.1).
config.resolver.blockList = [
  /node_modules\/zustand\/node_modules\/react\/.*/,
  /node_modules\/use-sync-external-store\/node_modules\/react\/.*/,
  /node_modules\/next\/node_modules\/react\/.*/,
  /node_modules\/react-dom\/node_modules\/react\/.*/,
  /node_modules\/styled-jsx\/node_modules\/react\/.*/,
  /node_modules\/@radix-ui\/.*\/node_modules\/react\/.*/,
  /node_modules\/@prisma\/.*\/node_modules\/react\/.*/,
];

// @/ alias support — maps to src/
config.resolver.alias = {
  '@': path.resolve(projectRoot, 'src'),
};

module.exports = config;
