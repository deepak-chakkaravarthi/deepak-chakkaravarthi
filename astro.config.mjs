import { defineConfig } from 'astro/config';

const [owner, repository] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const pagesHost = owner ? `${owner.toLowerCase()}.github.io` : '';

export default defineConfig({
  site: pagesHost ? `https://${pagesHost}` : undefined,
  base: repository && repository.toLowerCase() !== pagesHost ? `/${repository}` : '/',
  devToolbar: { enabled: false },
});
