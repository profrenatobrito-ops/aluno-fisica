// Serviço simples: deixa o site instalável como app. Sempre busca a versão nova na internet.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>self.clients.claim());
self.addEventListener('fetch',()=>{});
