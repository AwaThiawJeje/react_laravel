<?php 
/*
CORS (Cross-Origin Resource Sharing) : 
Par sécurité, un navigateur bloque les requêtes vers un autre domaine/port.
CORS dit à Laravel d'autoriser explicitement les appels venant de localhost:5173 (ton React)
*/

return [
    'paths' => ['api/*'],
    'allowed_origins' => ['http://localhost:5173'],
    'allowed_methods' => ['*'],
    'allowed_headers' => ['*'],
];