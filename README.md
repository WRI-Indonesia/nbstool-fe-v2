# Getting started

Make sure using node v16.20.0 and npm v8.19.4

```shell
## install all dependencies
npm install

## update .env file following your db credential
## then run this command to migrate updated db table
npx prisma generate
npx prisma migrate dev

## seeding if needed
npx prisma db seed

## run development with local .env
npm run dev:local
## run development with production .env
npm run dev:prod

## run deployment SSR with local .env
npm run deploy:local
## run deployment SSR with production .env
npm run deploy:prod

## run test
npm run test
## run test with GUI
npm run test:open
```
