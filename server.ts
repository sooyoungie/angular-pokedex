import { APP_BASE_HREF } from '@angular/common';
import { AngularNodeAppEngine, createNodeRequestHandler, isMainModule, writeResponseToNodeResponse } from '@angular/ssr/node';
import express from 'express';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import bootstrap from './src/main.server';

const server = express();
const serverDistFolder = dirname(fileURLToPath(import.meta.url));
const browserDistFolder = resolve(serverDistFolder, '../browser');

const angularApp = new AngularNodeAppEngine();

server.set('view engine', 'html');
server.set('views', browserDistFolder);

server.get('*.*', express.static(browserDistFolder, {
  maxAge: '1y'
}));

server.get('*', (req, res, next) => {
  angularApp
    .handle(req)
    .then((response) => {
      if (response) {
        writeResponseToNodeResponse(response, res);
      } else {
        next();
      }
    })
    .catch((err: any) => next(err));
});

const port = process.env['PORT'] || 4000;

server.listen(port, () => {
  console.log(`Node Express server listening on http://localhost:${port}`);
});

export default server;