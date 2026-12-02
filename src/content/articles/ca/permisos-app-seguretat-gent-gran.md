---
key: permisos-explicados
title: "Permisos d’una app de seguretat per a gent gran"
description: "Permisos d’una app de seguretat per a gent gran: per a què serveixen la ubicació, els SMS, el telèfon o l’accessibilitat i com revisar-los a Android."
date: 2026-11-27
tags: [permisos app seguretat, permisos android gent gran, ubicació sempre, permisos app sos]
category: guide
shot: apps
---

Instal·les una app de seguretat al mòbil de la teva mare i, de cop, apareixen cinc o sis finestres demanant permisos: ubicació, SMS, trucades, notificacions… És normal tenir dubtes. Cal tot això? És segur acceptar-ho?

La resposta curta: **una app de seguretat necessita alguns permisos per fer la seva feina**, perquè enviar un avís, trucar o dir on és la persona són coses que Android protegeix. La clau és que cada permís tingui un motiu clar i que tu sàpigues revisar-lo. Aquí tens per a què serveix cadascun i com comprovar-los.

## Per què Android demana permís per a tot

Android separa el que una app pot fer tota sola del que necessita la teva autorització. Llegir la ubicació, enviar un SMS o fer una trucada són accions delicades, així que el sistema pregunta abans.

Això és una bona notícia. Vol dir que **decideixes tu** i que pots treure un permís quan vulguis. Una app seriosa explica per què demana cada cosa i continua funcionant, encara que amb menys funcions, si li dius que no a alguna cosa que no és imprescindible.

## Els permisos habituals i per a què serveixen

### Ubicació (i «Permet sempre»)

Serveix perquè un avís d’emergència digui **on és la persona**, normalment amb un enllaç de mapa. També la fan servir funcions com el temps de la zona.

Android ofereix diverses opcions: «Permet només mentre s’utilitza l’aplicació», «Pregunta cada vegada» i, en molts mòbils, «Permet sempre». Per a una alerta que pot saltar amb la pantalla apagada o l’app tancada, **l’opció «sempre» és la que garanteix que la ubicació estigui disponible**. Si en tries una altra, l’avís pot sortir sense ubicació.

Que l’app pugui llegir la ubicació no vol dir que l’enviï a ningú. El que importa és saber **quan** la comparteix. T’ho expliquem a [compartir la ubicació amb el seu consentiment](key:compartir-ubicacion).

### SMS

Permet **enviar un missatge de text d’avís** als contactes d’emergència. L’SMS té un gran avantatge: arriba encara que no hi hagi dades mòbils ni Wi-Fi, només amb cobertura.

Sense aquest permís, l’avís dependria d’internet, que és justament el que pot fallar en el pitjor moment.

### Telèfon i trucades

Serveix per **trucar automàticament** als contactes d’emergència, gestionar les trucades entrants o mostrar qui truca a pantalla completa. Si l’app substitueix l’aplicació de Telèfon, Android també et demanarà que la triïs com a **app de telèfon predeterminada**.

### Contactes

Permet mostrar la família amb nom i foto, i triar qui són els contactes d’emergència sense haver d’escriure números a mà.

### Notificacions

Des d’Android 13, les apps han de demanar permís per mostrar notificacions. Per a una app de seguretat són importants: **els avisos d’alarmes, cites o alertes pendents** es mostren així. Si es denega, algunes alertes poden passar desapercebudes.

### Alarmes i recordatoris

A les versions recents d’Android hi ha un permís especial per **programar alarmes exactes**. És el que fa que el recordatori de les pastilles soni a les nou en punt i no «cap a les nou».

### Mostrar sobre altres apps (superposició)

Permet que l’app mostri una finestra **a sobre del que hi hagi a la pantalla**, per exemple un compte enrere d’emergència o una trucada entrant. És un permís potent: en apps desconegudes, val més desconfiar si el demanen sense motiu.

### Accessibilitat

És el permís més delicat. Un servei d’accessibilitat pot **llegir el que apareix a la pantalla i actuar en nom de l’usuari**. Està pensat per ajudar persones amb discapacitat, i algunes apps legítimes el fan servir per a funcions concretes.

Però també és el que més busquen les apps fraudulentes. Regla pràctica: **activa l’accessibilitat només per a apps que coneixes, baixades de Google Play, i quan entenguis per a què la volen**. Si una app que algú t’ha recomanat per telèfon et demana accessibilitat, atura’t i consulta-ho.

## Senyals que un permís no té sentit

Pregunta’t sempre: aquesta funció necessita això? Algunes pistes d’alarma:

- Una llanterna o un joc que demana SMS, trucades o accessibilitat.
- Una app que deixa de funcionar del tot si li negues un permís que no té res a veure amb la seva funció principal.
- Pressa o pressió: «activa-ho ara o perdràs el teu compte».
- Apps instal·lades des d’un enllaç rebut per missatge, fora de Google Play.

En canvi, en una app de seguretat, la ubicació, els SMS i el telèfon sí que encaixen amb el que promet: avisar, dir on ets i trucar.

## Com revisar els permisos a Android

Els noms canvien segons la marca, però a la majoria de mòbils el camí és semblant.

### Veure els permisos d’una app

1. Obre **Configuració** (o «Ajustos», segons el mòbil).
2. Entra a **Aplicacions** (de vegades «Apps» o «Gestió d’aplicacions»).
3. Busca l’app i toca **Permisos**.
4. Veuràs què està permès i què no. Toca cadascun per canviar-lo.

### Veure quines apps fan servir un permís

En molts mòbils amb Android 12 o posterior: **Configuració → Privadesa → Gestor de permisos**. Allà tries, per exemple, «Ubicació» i veus totes les apps que la tenen. És la manera més ràpida de detectar alguna cosa estranya.

### Permisos especials

La superposició, les alarmes exactes i alguns altres són en un altre lloc: **Configuració → Aplicacions → Accés especial d’aplicacions** (o «Permisos especials»). L’accessibilitat es revisa a **Configuració → Accessibilitat**, a l’apartat d’aplicacions instal·lades o baixades.

## El detall que gairebé ningú revisa: permisos que es treuen sols

Android pot **retirar automàticament els permisos de les apps que no s’obren** durant un temps. A la majoria de mòbils apareix a la fitxa de l’app com «Suprimeix els permisos si no s’utilitza l’aplicació» o «Posa en pausa l’activitat si no s’utilitza».

Per a una app de seguretat que la persona gairebé mai no obre a mà, això pot ser un problema: un dia l’avís deixa de funcionar sense que ningú se n’adoni. **Desactiva aquesta opció** a l’app de seguretat.

Passa una cosa semblant amb l’estalvi de bateria, que pot frenar alarmes i avisos en segon pla. T’ho expliquem pas a pas a [com evitar que l’estalvi de bateria bloquegi les alertes](key:ahorro-bateria).

## Com ho fa NexElder

[NexElder](/ca/) agrupa la configuració a **«Preparar el mòbil»**: el deixa com a pantalla d’inici i app de Telèfon, i va demanant els permisos necessaris per a cada funció. Així, per exemple, el [botó SOS](key:sos) pot enviar un SMS amb la ubicació als contactes d’emergència i trucar-los l’un rere l’altre.

Algunes coses que convé saber:

- **La configuració es queda al mòbil.** No hi ha comptes, ni publicitat, ni analítica.
- Només surten del telèfon els avisos a la família i, si es fa servir el company Robi, el que se li diu.
- Al **Mode Cuidador**, protegit amb contrasenya, les guies de configuració marquen amb ✓ el que ja està a punt, perquè vegis d’un cop d’ull si falta alguna cosa.

## Parla’n amb el teu familiar

Els permisos no són només una qüestió tècnica. Si l’app pot compartir la ubicació, **la persona gran ho ha de saber i hi ha d’estar d’acord**. Explica-li per a què serveix cada cosa amb paraules senzilles: «Si prems l’SOS, ens arriba un missatge amb on ets».

L’Elena, per exemple, va revisar els permisos amb el seu pare, en Marcos, asseguts junts. Ell va voler saber què veia ella exactament. Quan ho va entendre, es va quedar més tranquil que si ho hagués configurat d’amagat. Tens més idees a [cuidar sense envair la seva intimitat](key:cuidar-sin-invadir).

I recorda-ho: cap app **no substitueix el 112** ni un servei de teleassistència professional. Depèn de la bateria, de la cobertura i que els permisos continuïn actius.

## Llista ràpida de revisió

Cada pocs mesos, o després d’una actualització gran del mòbil, comprova:

1. Ubicació a «Permet sempre» per a l’app de seguretat.
2. SMS, telèfon i contactes permesos.
3. Notificacions i alarmes actives.
4. «Suprimeix els permisos si no s’utilitza l’aplicació» desactivat.
5. Estalvi de bateria sense restringir aquesta app.
6. Cap app desconeguda amb accessibilitat o superposició.
7. Una prova de l’avís, després d’avisar els contactes.

## En resum

Els permisos d’una app de seguretat no són un caprici: permeten avisar, dir on és la persona i trucar quan cal. Accepta els que tenen sentit, desconfia dels que no, i revisa’ls de tant en tant amb el teu familiar. Si busques una app que ho prepari tot pas a pas, fes una ullada a [NexElder](/ca/).
