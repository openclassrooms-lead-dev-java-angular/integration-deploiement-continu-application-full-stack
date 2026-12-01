<p align="center">
   <img src="./front/src/favicon.png" width="192px" />
</p>

# MicroCRM (P7 - Développeur Full-Stack - Java et Angular - Mettez en œuvre l'intégration et le déploiement continu d'une application Full-Stack)

MicroCRM est une application de démonstration basique ayant pour être objectif de servir de socle pour le module "P7 -
Développeur Full-Stack".

L'application MicroCRM est une implémentation simplifiée d'
un ["CRM" (Customer Relationship Management)](https://fr.wikipedia.org/wiki/Gestion_de_la_relation_client). Les
fonctionnalités sont limitées à la création, édition et la visualisations des individus liés à des organisations.

![Page d'accueil](screenshots/screenshot_1.png)
![Édition de la fiche d'un individu](screenshots/screenshot_2.png)

## Code source

### Organisation

Ce [monorepo](https://en.wikipedia.org/wiki/Monorepo) contient les 2 composantes du projet "MicroCRM":

- La partie serveur (ou "backend"), en Java SpringBoot 3;
- La partie cliente (ou "frontend"), en Angular 17.

### Démarrer avec les sources

#### Serveur

##### Dépendances

- [OpenJDK >= 17](https://openjdk.org/)

##### Procédure

1. Se positionner dans le répertoire `back` avec une invite de commande:

   ```shell
   cd back
   ```

2. Construire le JAR:

   ```shell
   # Sur Linux
   ./gradlew build

   # Sur Windows
   gradlew.bat build
   ```

3. Démarrer le service:

   ```shell
   java -jar build/libs/microcrm-0.0.1-SNAPSHOT.jar
   ```

Puis ouvrir l'URL http://localhost:8080 dans votre navigateur.

#### Client

##### Dépendances

- [NPM >= 10.2.4](https://www.npmjs.com/)

##### Procédure

1. Se positionner dans le répertoire `front` avec une invite de commande:

   ```shell
   cd front
   ```

2. (La première fois seulement) Installer les dépendances NodeJS:

   ```shell
   npm install
   ```

3. Démarrer le service de développement:

   ```shell
   npx @angular/cli serve
   ```

Puis ouvrir l'URL http://localhost:4200 dans votre navigateur.

### Exécution des tests

#### Client

**Dépendances**

- Google Chrome ou Chromium

Dans votre terminal:

```shell
cd front
CHROME_BIN=</path/to/google/chrome> npm test
```

#### Serveur

Dans votre terminal:

```shell
cd back
./gradlew test
```

### Images Docker et orchestration avec Docker Compose

L'application MicroCRM est conteneurisée à l'aide de deux images Docker distinctes :

- Frontend : application Angular servie par Caddy.
- Backend : API Spring Boot exécutée avec Java 17.

L'orchestration des deux services est assurée par Docker Compose. Le frontend communique avec le backend via un réseau
Docker privé. Les requêtes API sont transmises par Caddy grâce à un reverse proxy.

#### Prérequis

Docker installé.

Docker Compose v2 disponible.

Docker Desktop démarré si l'environnement utilisé est Windows ou macOS.

#### Architecture

L'application utilise deux conteneurs :

| Service        | Technologie            | Port                             | 
|----------------|------------------------|----------------------------------|
| microcrm-front | Angular + Caddy        | 80 (hôte)                        |
| microcrm-back  | Spring Boot + Java 17  | 8080 (interne au réseau Docker)  |

Le backend n'expose pas directement son port sur la machine hôte. Les appels API passent par le frontend et le reverse
proxy Caddy.

#### Developpement mode

##### Construire et executer l'image

Depuis la racine du dépôt, exécuter :

```shell
docker compose up -d --build
```

Cette commande :
- Construit l'image Docker du frontend. 
- Construit l'image Docker du backend. 
- Crée les conteneurs nécessaires. 
- Configure le réseau privé entre les deux services. 
- Démarre les conteneurs en arrière-plan.

#### Accéder à l'application

Une fois les conteneurs démarrés, l'application est accessible à l'adresse :
[http://localhost](http://localhost)

Le frontend est servi par Caddy sur le port 80. Les requêtes API sont automatiquement redirigées vers le backend Spring Boot sur le réseau Docker interne.

##### Consulter les logs

Pour consulter les logs des deux services :
````shell
docker compose logs -f
````

Pour consulter uniquement les logs du frontend :

````shell
docker compose logs -f microcrm-front
````

Pour consulter uniquement les logs du backend :

````shell
docker compose logs -f microcrm-back
````

##### Vérifier l'état des conteneurs

````shell
docker compose ps
````

Cette commande permet de vérifier que les deux services sont démarrés.

##### Arrêter l'application

````shell
docker compose down
````

Cette commande arrête et supprime les conteneurs ainsi que le réseau créé par Docker Compose.

Les images Docker ne sont pas supprimées.

##### Reconstruire les images

Pour reconstruire les images après une modification du code ou de la configuration :

````shell
docker compose build --no-cache
docker compose up -d
````

##### Utiliser les images publiées sur GHCR

Les images frontend et backend sont également publiées automatiquement dans GitHub Container Registry (GHCR) par le pipeline CI/CD.

Pour récupérer les images publiées, il est possible d'utiliser :

````shell
docker compose pull
docker compose up -d
````

Cette commande suppose que le fichier Docker Compose référence les images GHCR et les tags souhaités. Pour un registre privé, une authentification préalable est nécessaire.