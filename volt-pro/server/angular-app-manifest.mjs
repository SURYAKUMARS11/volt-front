
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/signin"
  },
  {
    "renderMode": 2,
    "route": "/signup"
  },
  {
    "renderMode": 2,
    "route": "/home"
  },
  {
    "renderMode": 2,
    "route": "/recharge"
  },
  {
    "renderMode": 2,
    "route": "/withdrawal"
  },
  {
    "renderMode": 2,
    "route": "/team"
  },
  {
    "renderMode": 2,
    "route": "/orders"
  },
  {
    "renderMode": 2,
    "route": "/about"
  },
  {
    "renderMode": 2,
    "route": "/settings"
  },
  {
    "renderMode": 2,
    "route": "/invite"
  },
  {
    "renderMode": 2,
    "route": "/invest"
  },
  {
    "renderMode": 2,
    "route": "/add-bank-card"
  },
  {
    "renderMode": 2,
    "route": "/set-trade-password"
  },
  {
    "renderMode": 2,
    "route": "/mission"
  },
  {
    "renderMode": 2,
    "route": "/gift"
  },
  {
    "renderMode": 2,
    "route": "/withdrawal-record"
  },
  {
    "renderMode": 2,
    "route": "/deposit-record"
  },
  {
    "renderMode": 2,
    "redirectTo": "/",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 24373, hash: '297d751070432601f2677dbeda7a79daedff0ee59c6b0c92454d595abb9d6518', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 17477, hash: '61e1b605dad8c3edcea20af25ec9284ebd0b31c34105be1f644e9d94b70d2401', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 24662, hash: '8055df32b0593a121926eb785e170e39f0bd43fbd671d7505a27bcfbcde2ce84', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'signin/index.html': {size: 24662, hash: '8055df32b0593a121926eb785e170e39f0bd43fbd671d7505a27bcfbcde2ce84', text: () => import('./assets-chunks/signin_index_html.mjs').then(m => m.default)},
    'recharge/index.html': {size: 24662, hash: '8055df32b0593a121926eb785e170e39f0bd43fbd671d7505a27bcfbcde2ce84', text: () => import('./assets-chunks/recharge_index_html.mjs').then(m => m.default)},
    'withdrawal/index.html': {size: 24662, hash: '8055df32b0593a121926eb785e170e39f0bd43fbd671d7505a27bcfbcde2ce84', text: () => import('./assets-chunks/withdrawal_index_html.mjs').then(m => m.default)},
    'team/index.html': {size: 24662, hash: '8055df32b0593a121926eb785e170e39f0bd43fbd671d7505a27bcfbcde2ce84', text: () => import('./assets-chunks/team_index_html.mjs').then(m => m.default)},
    'orders/index.html': {size: 24662, hash: '8055df32b0593a121926eb785e170e39f0bd43fbd671d7505a27bcfbcde2ce84', text: () => import('./assets-chunks/orders_index_html.mjs').then(m => m.default)},
    'settings/index.html': {size: 24662, hash: '8055df32b0593a121926eb785e170e39f0bd43fbd671d7505a27bcfbcde2ce84', text: () => import('./assets-chunks/settings_index_html.mjs').then(m => m.default)},
    'signup/index.html': {size: 24662, hash: '8055df32b0593a121926eb785e170e39f0bd43fbd671d7505a27bcfbcde2ce84', text: () => import('./assets-chunks/signup_index_html.mjs').then(m => m.default)},
    'home/index.html': {size: 24662, hash: '8055df32b0593a121926eb785e170e39f0bd43fbd671d7505a27bcfbcde2ce84', text: () => import('./assets-chunks/home_index_html.mjs').then(m => m.default)},
    'about/index.html': {size: 24662, hash: '8055df32b0593a121926eb785e170e39f0bd43fbd671d7505a27bcfbcde2ce84', text: () => import('./assets-chunks/about_index_html.mjs').then(m => m.default)},
    'set-trade-password/index.html': {size: 24662, hash: '8055df32b0593a121926eb785e170e39f0bd43fbd671d7505a27bcfbcde2ce84', text: () => import('./assets-chunks/set-trade-password_index_html.mjs').then(m => m.default)},
    'invite/index.html': {size: 24662, hash: '8055df32b0593a121926eb785e170e39f0bd43fbd671d7505a27bcfbcde2ce84', text: () => import('./assets-chunks/invite_index_html.mjs').then(m => m.default)},
    'add-bank-card/index.html': {size: 24662, hash: '8055df32b0593a121926eb785e170e39f0bd43fbd671d7505a27bcfbcde2ce84', text: () => import('./assets-chunks/add-bank-card_index_html.mjs').then(m => m.default)},
    'invest/index.html': {size: 24662, hash: '8055df32b0593a121926eb785e170e39f0bd43fbd671d7505a27bcfbcde2ce84', text: () => import('./assets-chunks/invest_index_html.mjs').then(m => m.default)},
    'deposit-record/index.html': {size: 24662, hash: '8055df32b0593a121926eb785e170e39f0bd43fbd671d7505a27bcfbcde2ce84', text: () => import('./assets-chunks/deposit-record_index_html.mjs').then(m => m.default)},
    'withdrawal-record/index.html': {size: 24662, hash: '8055df32b0593a121926eb785e170e39f0bd43fbd671d7505a27bcfbcde2ce84', text: () => import('./assets-chunks/withdrawal-record_index_html.mjs').then(m => m.default)},
    'gift/index.html': {size: 24662, hash: '8055df32b0593a121926eb785e170e39f0bd43fbd671d7505a27bcfbcde2ce84', text: () => import('./assets-chunks/gift_index_html.mjs').then(m => m.default)},
    'mission/index.html': {size: 24662, hash: '8055df32b0593a121926eb785e170e39f0bd43fbd671d7505a27bcfbcde2ce84', text: () => import('./assets-chunks/mission_index_html.mjs').then(m => m.default)},
    'styles-L4BHWXFD.css': {size: 11097, hash: 'RlvX8oC+mPQ', text: () => import('./assets-chunks/styles-L4BHWXFD_css.mjs').then(m => m.default)}
  },
};
