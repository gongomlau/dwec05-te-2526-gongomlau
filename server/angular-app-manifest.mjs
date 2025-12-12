
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/dwec05-te-2526-gongomlau/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/dwec05-te-2526-gongomlau"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 815, hash: 'df477ed0f5fcdd4c61958a88bb8eea6e8a63501449ed9353f4a912fca7a3dbc7', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 983, hash: 'c36aa02e037eed168e6b1cdcbe485f05518984144c9c5af347ea2ec529da51b3', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 6156, hash: 'aec4751d816136abc40484d0a5b49925c038163f76187846eb2782c1ea8516ef', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-ELCCKTQS.css': {size: 220, hash: 'rvQi2EeBwK8', text: () => import('./assets-chunks/styles-ELCCKTQS_css.mjs').then(m => m.default)}
  },
};
