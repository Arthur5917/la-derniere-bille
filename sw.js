// le jeu est parti à l'adresse /marbix/ : l'ancien gardien se retire, sans toucher aux données du joueur
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
