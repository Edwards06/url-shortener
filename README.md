# URL Shortener

O aplicație simplă care scurtează linkuri, scrisă în Node.js + Express.

## Ce face

- Primești un URL lung, primești înapoi un cod scurt
- Accesezi codul scurt, ești redirecționat automat către URL-ul original

## Instalare

npm install

## Rulare

node app.js

Serverul pornește pe `http://localhost:3000`

## Utilizare

**Creezi un link scurt:**

POST /shorten

Body (JSON):
{ "url": "https://exemplu.com" }

Răspuns:
{ "cod": "aB3xY9", "link_scurt": "http://localhost:3000/aB3xY9" }

**Accesezi linkul scurt:**

GET /:cod

Te redirecționează automat către URL-ul original.
Made by EDW
