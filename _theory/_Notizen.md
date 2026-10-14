comands for terminal:
Neuen Nest-Projekt erstellen:
* nest new projektname
    >> npm
    >> n
    >> nur enter

Neue Type ORM installieren:
npm install @nestjs/typeorm typeorm pg

Swagger Command for Terminal:
npm install @nestjs/swagger swagger-ui-express
danach main öndern (config einfügen)
danach überprüfen: http://localhost:3001/swagger

Swagger Command for Terminal:
npm install @nestjs/swagger swagger-ui-express
danach main öndern (config einfügen)
danach überprüfen: http://localhost:3001/swagger

Bibliothek für Ananymisierung der Passwörter:
npm install bcrypt
npm install --save-dev @types/bcrypt

Password hashen 
<< im Terminal eingeben:
read -s 'AUTH_HASH_INPUT?test@test.com: '
echo
AUTH_HASH_INPUT="$AUTH_HASH_INPUT" node -e 'require("bcrypt").hash(process.env.AUTH_HASH_INPUT, 10).then(console.log)'
unset AUTH_HASH_INPUT
* danach blendet sich die eingegebene Mail ein
* das zu gehashte Passwort eigeben (sieht man nicht)
* Hasht kopieren und bei Beekeeper eingeben, oder:
>>>
Den Hash in der Datenbank speichern
Öffne in deinem Datenbank-Tool eine SQL-Konsole und führe das hier aus. Ersetze den Platzhalter durch den kopierten Hash:
--- Terminal: ---
UPDATE users
SET password = '<HIER_DEN_BCRYPT_HASH_EINFÜGEN>'
WHERE id = <Hier die id vom gewünschtem User eingeben>;
>>> 
Prüfe anschließend, dass der Account aktiv ist und die Rolle ADMIN hat:
--- Terminal: ---     
SELECT id, email, role, active
FROM users
WHERE id = <Hier die id vom gewünschtem User eingeben>;
______
<< Postman auf User 31 einstellen
Postman aktualisiert eine importierte Collection nicht automatisch, wenn sich die JSON-Datei ändert. Stelle daher den Request in deiner geöffneten Collection ein:
1. Öffne Users_create customer (201) und gehe zu Authorization.
2. Wähle Inherit auth from parent.
3. Öffne die Einstellungen der Collection. Bei Authorization muss Basic Auth stehen. Als Username verwendest du die E-Mail von User 31; als Password {{PASSWORD_Auth}}.
4. Öffne den Tab Variables der Collection. Setze bei PASSWORD_Auth den Current Value auf genau das Klartextpasswort, das du eben eingegeben hast. Nicht den Hash.

<< Create-Request senden
   Sende Users_create customer (201) erneut. Bei Erfolg sollte Postman 201 anzeigen.
   Die Felder im JSON-Body sind für den neu anzulegenden User. Dieses Passwort ist nicht das Passwort für User 31. Der Code setzt neue User außerdem immer auf die Rolle CUSTOMER; dieser Request kann keinen Admin oder Agent anlegen.

* Für Confirmation:
  npm install nodemailer@^9.1.1
  npm install --save-dev @types/nodemailer
  npm install nodemailer
  npm install @nestjs/config
  npm install @nestjs-modules/mailer

* Für Google Module AI Agent Antwort:
  npm install @google/genai

* Docker Befehl für Terminal, um die EMBEDDING Base zu installieren:
  docker run -d --name qdrant -p 6333:6333 -v qdrant_storage:/qdrant/storage qdrant/qdrant
* Zum runterladen der Qdrant:
  https://github.com/qdrant/qdrant-web-ui
* 👉 qdrant-x86_64-apple-darwin.tar.gz

* --> Unbedingt danach hier im Terminal diesen Befehl:
npm install langchain @langchain/openai @langchain/google-genai @langchain/qdrant

* Webseite Qdrant:
  http://localhost:6333/dashboard#/collections

* Multer Bibliothek für ingestion_controller:
  npm install multer
  npm install -D @types/multer 

* Test: 
curl http://localhost:6333/
curl http://localhost:6333/collections

* PDF Parse Bibliothek:
  npm install pdf-parse mammoth
* 
