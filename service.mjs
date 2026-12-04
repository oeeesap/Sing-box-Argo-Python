import { field, secretString } from '@prisma/composer/arktype';
import node from '@prisma/composer/node';
import { compute } from '@prisma/composer-prisma-cloud';
import { type } from 'arktype';

// The app's one service: the health-check server plus the ./main Go binary
// it launches. The build copies server.mjs, this declaration and the Go
// binary into dist/ (see the build script); packages stay external, so
// deploy stages them from node_modules.
export default compute({
  name: 'web',
  deps: {},
  build: node({
    module: import.meta.url,
    dir: './dist',
    entry: './server.mjs',
    dependencies: 'external',
  }),
  input: type({
    'argoDomain?': field(type('string')),
    'argoAuth?': secretString(),
  }),
});
