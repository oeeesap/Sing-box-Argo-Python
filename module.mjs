import { appRoot } from '@prisma/composer';
import { variable } from '@prisma/composer-prisma-cloud';
import service from './service.mjs';

export default appRoot('sing-box-argo-python', ({ provision }) => {
  const argoDomain = provision(variable({ name: 'ARGO_DOMAIN' })); // The fixed Argo tunnel domain clients reach the node through.
  const argoAuth = provision(variable.secret({ name: 'ARGO_AUTH' })); // The Cloudflare tunnel token that authenticates the fixed tunnel.
  provision(service, { input: { argoDomain, argoAuth } });
});
