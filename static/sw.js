/* ==================================================
   VISION HOUSE - CENTRE DE CONTROLE
   SERVICE WORKER
   VERSION 0.3.0
================================================== */

"use strict";

/* ==================================================
   01 - CONFIGURATION
================================================== */

const APP_VERSION = "0.3.0";

const CACHE_PREFIX = "vision-house-";

const STATIC_CACHE =
    CACHE_PREFIX + "static-" + APP_VERSION;

const STATIC_ASSETS = [

    "/static/style.css",
    "/static/manifest.json",
    "/static/logo.png",
    "/static/icons/apple-touch-icon.png",
    "/static/icons/icon-192.png",
    "/static/icons/icon-512.png",
    "/static/icons/icon-maskable-512.png"

];

const ALLOWED_ASSETS = new Set(STATIC_ASSETS);

/* ==================================================
   02 - VERIFICATION DES RESSOURCES
================================================== */

function isCacheable(response, url) {

    if (!response || !response.ok) {

        return false;

    }

    if (response.redirected) {

        return false;

    }

    const contentType =
        response.headers.get("Content-Type") || "";

    const cacheControl =
        response.headers.get("Cache-Control") || "";

    if (/no-store|private/i.test(cacheControl)) {

        return false;

    }

    if (url.pathname.endsWith(".css")) {

        return contentType.includes("text/css");

    }

    if (url.pathname.endsWith(".png")) {

        return contentType.includes("image/png");

    }

    if (url.pathname.endsWith(".json")) {

        return contentType.includes("json");

    }

    return false;

}

/* ==================================================
   03 - INSTALLATION
================================================== */

self.addEventListener("install", function (event) {

    event.waitUntil(

        (async function () {

            const cache =
                await caches.open(STATIC_CACHE);

            await Promise.allSettled(

                STATIC_ASSETS.map(async function (asset) {

                    try {

                        const response = await fetch(asset, {

                            cache: "reload",

                            credentials: "omit"

                        });

                        const url = new URL(
                            asset,
                            self.location.origin
                        );

                        if (isCacheable(response, url)) {

                            await cache.put(asset, response);

                        }

                    } catch (error) {

                        console.warn(
                            "Vision House : ressource indisponible",
                            asset
                        );

                    }

                })

            );

            await self.skipWaiting();

        })()

    );

});

/* ==================================================
   04 - ACTIVATION ET NETTOYAGE
================================================== */

self.addEventListener("activate", function (event) {

    event.waitUntil(

        (async function () {

            const cacheNames = await caches.keys();

            await Promise.all(

                cacheNames

                    .filter(function (name) {

                        return (

                            name.startsWith(CACHE_PREFIX) &&

                            name !== STATIC_CACHE

                        );

                    })

                    .map(function (name) {

                        return caches.delete(name);

                    })

            );

            await self.clients.claim();

            const clients = await self.clients.matchAll({

                type: "window",

                includeUncontrolled: true

            });

            clients.forEach(function (client) {

                client.postMessage({

                    type: "APP_UPDATED",

                    version: APP_VERSION

                });

            });

        })()

    );

});

/* ==================================================
   05 - PAGE HORS CONNEXION
================================================== */

function offlineResponse() {

    const html = `

        <!DOCTYPE html>

        <html lang="fr">

        <head>

            <meta charset="UTF-8">

            <meta name="viewport"
                  content="width=device-width,
                  initial-scale=1.0,
                  viewport-fit=cover">

            <meta name="theme-color"
                  content="#090a0c">

            <meta name="color-scheme"
                  content="dark">

            <title>
                Hors connexion | Vision House
            </title>

            <style>

                * {

                    box-sizing: border-box;

                }

                body {

                    margin: 0;

                    min-height: 100vh;

                    min-height: 100dvh;

                    display: flex;

                    align-items: center;

                    justify-content: center;

                    padding: 24px;

                    background:

                        radial-gradient(
                            ellipse at 50% 0%,
                            rgba(212,175,55,.09),
                            transparent 50%
                        ),

                        #090a0c;

                    color: #f5f5f7;

                    font-family:
                        -apple-system,
                        BlinkMacSystemFont,
                        "Segoe UI",
                        sans-serif;

                }

                .container {

                    width: 100%;

                    max-width: 430px;

                    text-align: center;

                }

                .logo {

                    position: relative;

                    display: grid;

                    place-items: center;

                    width: 110px;

                    height: 110px;

                    margin: 0 auto 24px;

                    overflow: hidden;

                    background: #000000;

                    border: 1px solid
                        rgba(212,175,55,.35);

                    border-radius: 50%;

                    color: #d4af37;

                    font-size: 30px;

                    font-weight: 700;

                    box-shadow:
                        0 0 40px rgba(212,175,55,.08);

                }

                .logo img {

                    position: absolute;

                    inset: 0;

                    width: 100%;

                    height: 100%;

                    object-fit: contain;

                }

                .brand {

                    color: #f0d58a;

                    font-size: 18px;

                    letter-spacing: 3px;

                    font-weight: 650;

                }

                .subtitle {

                    margin-top: 10px;

                    color: #d4af37;

                    font-size: 10px;

                    letter-spacing: 2px;

                }

                .card {

                    margin-top: 30px;

                    padding: 28px 22px;

                    background: #15171c;

                    border: 1px solid
                        rgba(212,175,55,.22);

                    border-radius: 22px;

                    box-shadow:
                        0 12px 35px rgba(0,0,0,.2);

                }

                h1 {

                    font-size: 24px;

                    letter-spacing: -0.5px;

                    font-weight: 650;

                }

                p {

                    color: #b3b5bf;

                    font-size: 13px;

                    line-height: 1.8;

                }

                .status {

                    display: inline-flex;

                    align-items: center;

                    gap: 8px;

                    padding: 8px 12px;

                    background: rgba(255,119,119,.08);

                    border: 1px solid
                        rgba(255,119,119,.22);

                    color: #ff7777;

                    border-radius: 8px;

                    font-size: 11px;

                    font-weight: 600;

                }

                .dot {

                    width: 7px;

                    height: 7px;

                    border-radius: 50%;

                    background: #ff7777;

                }

                .retry-button {

                    display: flex;

                    align-items: center;

                    justify-content: center;

                    width: 100%;

                    min-height: 50px;

                    margin-top: 22px;

                    padding: 14px;

                    background:

                        linear-gradient(
                            135deg,
                            #e6c46b,
                            #d4af37
                        );

                    color: #090a0c;

                    border: 1px solid #d4af37;

                    border-radius: 10px;

                    font-size: 13px;

                    font-weight: 700;

                    text-decoration: none;

                    cursor: pointer;

                }

                .retry-button:focus-visible {

                    outline: 2px solid #d4af37;

                    outline-offset: 4px;

                }

                .information {

                    margin-top: 20px;

                    padding: 14px;

                    background: rgba(212,175,55,.05);

                    border: 1px solid
                        rgba(212,175,55,.12);

                    border-radius: 10px;

                    color: #b3b5bf;

                    font-size: 11px;

                    line-height: 1.7;

                }

                footer {

                    margin-top: 30px;

                    color: #9295a1;

                    font-size: 11px;

                    line-height: 1.8;

                }

                footer strong {

                    color: #f0d58a;

                    font-size: 11px;

                    letter-spacing: 1.5px;

                }

                .version {

                    margin-top: 12px;

                    color: #777b88;

                    font-size: 10px;

                }

            </style>

        </head>

        <body>

            <main class="container">

                <div class="logo">

                    VH

                    <img
                        src="/static/logo.png"
                        alt="Vision House"
                        onerror="this.remove()">

                </div>

                <div class="brand">

                    VISION HOUSE

                </div>

                <div class="subtitle">

                    CENTRE DE CONTRÔLE

                </div>

                <div class="card">

                    <div class="status">

                        <span class="dot"></span>

                        Hors connexion

                    </div>

                    <h1>

                        Connexion indisponible

                    </h1>

                    <p>

                        Vision House ne parvient pas
                        à communiquer avec son serveur.

                        Vérifiez votre connexion Internet
                        avant de reprendre votre activité.

                    </p>

                    <a class="retry-button" href="/">

                        Réessayer la connexion

                    </a>

                    <div class="information">

                        Les données commerciales,
                        les missions, les ventes et les stocks
                        ne sont pas enregistrés dans le cache
                        du Service Worker.

                        Une connexion est nécessaire pour
                        consulter et modifier vos informations.

                    </div>

                </div>

                <footer>

                    <strong>VISION HOUSE</strong>

                    <p>

                        Une vision commune.

                        Des résultats mesurables.

                    </p>

                    Thibaut &amp; Colin

                    <div class="version">

                        Centre de contrôle · V0.3

                    </div>

                </footer>

            </main>

        </body>

        </html>

    `;

    return new Response(html, {

        status: 503,

        statusText: "Service Unavailable",

        headers: {

            "Content-Type": "text/html; charset=UTF-8",

            "Cache-Control": "no-store"

        }

    });

}

/* ==================================================
   06 - GESTION DU CACHE STATIQUE
================================================== */

async function handleStaticAsset(request, url) {

    const cacheKey = url.pathname;

    let cache = null;

    try {

        cache = await caches.open(STATIC_CACHE);

    } catch (error) {

        console.warn("Cache indisponible", error);

    }

    try {

        const response = await fetch(request, {

            cache: "no-cache",

            credentials: "omit"

        });

        if (cache && isCacheable(response, url)) {

            try {

                await cache.put(

                    cacheKey,

                    response.clone()

                );

            } catch (error) {

                console.warn(
                    "Impossible de conserver la ressource",
                    error
                );

            }

        }

        return response;

    } catch (error) {

        if (cache) {

            const cached = await cache.match(cacheKey);

            if (cached) {

                return cached;

            }

        }

        return new Response(

            "Ressource indisponible",

            {

                status: 503,

                headers: {

                    "Content-Type":
                        "text/plain; charset=UTF-8",

                    "Cache-Control": "no-store"

                }

            }

        );

    }

}

/* ==================================================
   07 - GESTION DES PAGES PRIVEES
================================================== */

async function handleNavigation(request) {

    try {

        return await fetch(request, {

            cache: "no-store"

        });

    } catch (error) {

        return offlineResponse();

    }

}

/* ==================================================
   08 - INTERCEPTION DES REQUETES
================================================== */

self.addEventListener("fetch", function (event) {

    const request = event.request;

    const url = new URL(request.url);

    // Les ventes, commandes, missions et modifications
    // sont toujours envoyees directement au serveur.

    if (request.method !== "GET") {

        return;

    }

    // Aucune mise en cache des domaines externes.

    if (url.origin !== self.location.origin) {

        return;

    }

    // Ressources graphiques publiques uniquement.

    if (

        ALLOWED_ASSETS.has(url.pathname) &&

        request.mode !== "navigate"

    ) {

        event.respondWith(

            handleStaticAsset(request, url)

        );

        return;

    }

    // Les pages de l'application utilisent
    // exclusivement les donnees du serveur.

    if (request.mode === "navigate") {

        event.respondWith(

            handleNavigation(request)

        );

        return;

    }

    // Les photographies privees des produits
    // ne sont jamais conservees dans le cache.

    if (url.pathname.startsWith("/product-photo/")) {

        event.respondWith(

            fetch(request, {

                cache: "no-store"

            })

        );

        return;

    }

    // Toutes les autres ressources sont gerees
    // normalement par le navigateur.

});

/* ==================================================
   09 - COMMUNICATION AVEC L'APPLICATION
================================================== */

self.addEventListener("message", function (event) {

    if (!event.data) {

        return;

    }

    if (event.data.type === "GET_VERSION") {

        if (event.source) {

            event.source.postMessage({

                type: "APP_VERSION",

                version: APP_VERSION

            });

        }

    }

    if (event.data.type === "SKIP_WAITING") {

        event.waitUntil(

            self.skipWaiting()

        );

    }

});

/* ==================================================
   FIN DU SERVICE WORKER
   VISION HOUSE - CENTRE DE CONTROLE V0.3
   THIBAUT & COLIN
================================================== */
