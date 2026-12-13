import type { Child, FC } from 'hono/jsx';

import { serveStatic } from '@hono/node-server/serve-static';
import { Hono } from 'hono';

import Footer from './components/footer.js';
import Header from './components/header.js';
import Main from './components/main.js';
import Repos from './components/repos.js';
import { projects } from './data/projects.js';

const app = new Hono();

app.use('/static/*', serveStatic({ root: './public' }));

const siteTitle = 'Carlos Acosta | Self-taught Developer';
const siteDescription =
  'Self-taught developer based in Colombia, building useful software through full-stack development and working toward AI engineering. Explore my projects and get in touch.';
const siteUrl = 'https://www.carlosaac23.me/';
const socialImage = `${siteUrl}static/og-image.png`;
const socialImageAlt =
  'Carlos Acosta — self-taught developer based in Colombia. Full-stack development, with a growing focus on AI.';

const Layout: FC<{ children: Child; projectsPage?: boolean }> = ({
  children,
  projectsPage = false,
}) => {
  const title = projectsPage ? 'Selected projects | Carlos Acosta' : siteTitle;
  const canonical = projectsPage ? siteUrl + 'projects' : siteUrl;

  return (
    <html lang='en'>
      <head>
        <meta charset='UTF-8' />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        <title>{title}</title>

        <meta name='description' content={siteDescription} />
        <link rel='canonical' href={canonical} />

        <meta
          name='keywords'
          content='Carlos Acosta, Full Stack Developer, Software Engineer, TypeScript, JavaScript, React, Go, Node.js, Hono, HTMX, Portfolio'
        />

        <meta name='author' content='Carlos Acosta' />
        <meta name='robots' content='index, follow' />

        <meta name='theme-color' content='#e9ebe5' />
        <meta name='color-scheme' content='light' />

        {/* <!-- Open Graph --> */}
        <meta property='og:type' content='website' />
        <meta property='og:title' content={title} />
        <meta property='og:description' content={siteDescription} />
        <meta property='og:url' content={canonical} />
        <meta property='og:image' content={socialImage} />
        <meta property='og:image:type' content='image/png' />
        <meta property='og:image:width' content='1200' />
        <meta property='og:image:height' content='630' />
        <meta property='og:image:alt' content={socialImageAlt} />
        <meta property='og:site_name' content='Carlos Acosta' />

        {/* <!-- Twitter --> */}
        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:title' content={title} />
        <meta name='twitter:description' content={siteDescription} />
        <meta name='twitter:image' content={socialImage} />
        <meta name='twitter:image:alt' content={socialImageAlt} />

        <link rel='stylesheet' href='/static/reset.css' />
        <link rel='stylesheet' href='/static/style.css' />
      </head>
      <body>
        <Header projectsPage={projectsPage} />
        <main>{children}</main>
        <Footer />
        <script type='module' src='/static/marcus/play.js'></script>
        <script type='module' src='/static/sound.js'></script>
        <script type='module' src='/static/nav.js'></script>
      </body>
    </html>
  );
};

app.get('/', c =>
  c.html(
    '<!DOCTYPE html>' +
    (
      <Layout>
        <Main />
      </Layout>
    )
  )
);

app.get('/projects', c =>
  c.html(
    '<!DOCTYPE html>' +
    (
      <Layout projectsPage>
        <Repos projects={projects} />
      </Layout>
    )
  )
);

export default app;
