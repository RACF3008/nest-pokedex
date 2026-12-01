<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# Ejecutar en desarrollo

1. Clonar el repositorio

```
git clone https://github.com/RACF3008/nest-pokedex.git
```

2. Ejecutar instalación de paquetes

```
npm i
```

3. Tener Nest CLI instalad

```
npm i -g @nestjs/cli
```

4. Levantar la BD

```
docker-compose up -d
```

5. Clonar el archivo `.env.template` y renombrar a `.env`

6. Llenar las variables de entorno definidas en el `.env`

7. Ejecutar la aplicación en dev:

```
npm run start:dev
```

8. Reconstruir BD con semilla

```
http://localhost:3000/api/seed
```

## Stack utilizado

- MongoDB
- NestJS
