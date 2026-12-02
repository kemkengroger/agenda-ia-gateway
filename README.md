# Agenda IA - API Gateway

Passerelle Express Gateway du contrat `openapi_palier1.yaml`. Elle écoute sur
`http://localhost:8080` et relaie les routes `/api/v1` vers le backend
`http://localhost:3000`.

La gateway retire le préfixe `/api/v1` avant de transmettre les requêtes,
pour correspondre aux chemins exposés par le backend.

## Démarrage local

Le backend doit être disponible sur le port 3000. La gateway et le backend
doivent partager le même secret de signature JWT :

```powershell
$env:JWT_SECRET = "remplacer-par-le-secret-utilise-par-le-backend"
npm start
```

Les routes `POST /api/v1/auth/register` et `POST /api/v1/auth/login` sont
publiques. Les autres routes `/api/v1` exigent un jeton `Bearer` valide. Les
requêtes ayant échoué à l'authentification renvoient le format `Erreur` défini
par le contrat. Le proxy autorise jusqu'à 20 secondes pour une réponse du
backend, notamment pour `/api/v1/ai/requests`.
