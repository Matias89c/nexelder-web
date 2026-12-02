---
key: permisos-explicados
title: "Autorisations d’une appli de sécurité pour senior"
description: "Autorisations d’une application de sécurité pour senior : à quoi servent la position, les SMS, le téléphone ou l’accessibilité, et comment les vérifier sur Android."
date: 2026-11-27
tags: [autorisations application android, application sécurité senior, autoriser tout le temps position, permissions android personne âgée]
category: guide
shot: apps
---

Vous installez une application de sécurité sur le téléphone de votre mère et, tout à coup, cinq ou six fenêtres s’affichent pour demander des autorisations : position, SMS, appels, notifications… Il est normal d’hésiter. Tout cela est-il vraiment nécessaire ? Peut-on accepter sans crainte ?

La réponse courte : **une application de sécurité a besoin de certaines autorisations pour faire son travail**. Envoyer une alerte, appeler ou indiquer où se trouve la personne sont des actions qu’Android protège. L’essentiel est que chaque autorisation ait une raison claire et que vous sachiez la vérifier. Voici à quoi sert chacune et comment les contrôler.

## Pourquoi Android demande la permission pour tout

Android distingue ce qu’une application peut faire seule de ce qui exige votre accord. Lire la position, envoyer un SMS ou passer un appel sont des actions sensibles : le système pose donc la question avant.

C’est plutôt une bonne nouvelle. Cela veut dire que **c’est vous qui décidez**, et que vous pouvez retirer une autorisation quand vous le souhaitez. Une application sérieuse explique pourquoi elle demande chaque chose. Elle continue de fonctionner, avec moins de fonctions, si vous refusez quelque chose qui n’est pas indispensable.

## Les autorisations courantes et leur utilité

### Position (et « Autoriser tout le temps »)

Elle permet à une alerte d’urgence d’indiquer **où se trouve la personne**, en général avec un lien vers une carte. Certaines fonctions s’en servent aussi, comme la météo du quartier.

Android propose plusieurs choix : « Autoriser seulement si l’appli est en cours d’utilisation », « Toujours demander » et, sur beaucoup de téléphones, « Autoriser tout le temps ». Une alerte peut se déclencher écran éteint ou application fermée. **Seule l’option « tout le temps » garantit alors que la position soit disponible.** Avec un autre choix, l’alerte risque de partir sans position.

Qu’une application puisse lire la position ne veut pas dire qu’elle l’envoie à quelqu’un. Ce qui compte, c’est de savoir **quand** elle la partage. Nous l’expliquons dans [partager la position avec son accord](key:compartir-ubicacion).

### SMS

Cette autorisation permet d’**envoyer un SMS d’alerte** aux contacts d’urgence. Le SMS a un grand avantage : il arrive même sans données mobiles ni Wi-Fi, avec un simple réseau.

Sans elle, l’alerte dépendrait d’internet. C’est justement ce qui peut manquer au pire moment.

### Téléphone et appels

Elle sert à **appeler automatiquement** les contacts d’urgence, à gérer les appels entrants ou à afficher en plein écran qui appelle. Si l’application remplace l’application Téléphone, Android vous demandera aussi de la choisir comme **application de téléphone par défaut**.

### Contacts

Elle permet d’afficher la famille avec son nom et sa photo. Elle permet aussi de choisir les contacts d’urgence sans taper les numéros à la main.

### Notifications

Depuis Android 13, les applications doivent demander l’autorisation d’afficher des notifications. Pour une application de sécurité, c’est important : **les rappels d’alarmes, de rendez-vous ou les alertes en attente** passent par là. Si vous refusez, certaines alertes peuvent passer inaperçues.

### Alarmes et rappels

Les versions récentes d’Android ont une autorisation spéciale pour **programmer des alarmes exactes**. C’est elle qui permet au rappel des médicaments de sonner à neuf heures pile, et non « vers neuf heures ».

### Superposition à d’autres applis

Elle permet à l’application d’afficher une fenêtre **par-dessus ce qui est à l’écran**, par exemple un compte à rebours d’urgence ou un appel entrant. C’est une autorisation puissante : si une application inconnue la réclame sans raison, méfiez-vous.

### Accessibilité

C’est l’autorisation la plus délicate. Un service d’accessibilité peut **lire ce qui s’affiche à l’écran et agir à la place de l’utilisateur**. Il est prévu pour aider les personnes en situation de handicap, et certaines applications légitimes l’utilisent pour des fonctions précises.

C’est aussi celle que recherchent le plus les applications frauduleuses. Règle pratique : **n’activez l’accessibilité que pour des applications que vous connaissez, installées depuis Google Play, et quand vous comprenez à quoi elle leur sert**. Si une application conseillée par quelqu’un au téléphone vous demande l’accessibilité, arrêtez-vous et demandez conseil.

## Les signes qu’une autorisation n’a pas de sens

Posez-vous toujours la question : cette fonction a-t-elle besoin de cela ? Quelques signaux d’alerte :

- Une lampe torche ou un jeu qui demande les SMS, les appels ou l’accessibilité.
- Une application qui ne fonctionne plus du tout si vous refusez une autorisation sans lien avec sa fonction principale.
- L’urgence ou la pression : « activez-le tout de suite ou vous perdrez votre compte ».
- Des applications installées depuis un lien reçu par message, en dehors de Google Play.

Dans une application de sécurité, en revanche, la position, les SMS et le téléphone correspondent bien à ce qu’elle promet : alerter, dire où vous êtes et appeler.

## Comment vérifier les autorisations sur Android

Les noms changent selon la marque, mais sur la plupart des téléphones le chemin se ressemble.

### Voir les autorisations d’une application

1. Ouvrez **Paramètres**.
2. Allez dans **Applications** (parfois « Applis » ou « Gestion des applications »).
3. Cherchez l’application et touchez **Autorisations**.
4. Vous voyez ce qui est autorisé et ce qui ne l’est pas. Touchez chaque ligne pour la modifier.

### Voir quelles applications utilisent une autorisation

Sur beaucoup de téléphones sous Android 12 ou plus récent : **Paramètres → Confidentialité → Gestionnaire d’autorisations**. Choisissez par exemple « Position » pour voir toutes les applications qui y ont accès. C’est le moyen le plus rapide de repérer quelque chose d’anormal.

### Autorisations spéciales

La superposition, les alarmes exactes et quelques autres se trouvent ailleurs : **Paramètres → Applications → Accès spécifiques des applications** (ou « Accès spéciaux »). L’accessibilité se vérifie dans **Paramètres → Accessibilité**, dans la rubrique des applications installées ou téléchargées.

## Le détail que presque personne ne vérifie : les autorisations retirées automatiquement

Android peut **retirer tout seul les autorisations des applications qu’on n’ouvre pas** pendant un certain temps. Sur la plupart des téléphones, l’option apparaît dans la fiche de l’application, sous un nom comme « Supprimer les autorisations si l’appli n’est pas utilisée » ou « Suspendre l’activité si l’appli n’est pas utilisée ».

Pour une application de sécurité que la personne n’ouvre presque jamais elle-même, c’est un piège : un jour, l’alerte cesse de fonctionner sans que personne ne s’en aperçoive. **Désactivez cette option** pour l’application de sécurité.

L’économiseur de batterie pose un problème voisin : il peut freiner les alarmes et les alertes en arrière-plan. Nous le détaillons pas à pas dans [comment empêcher l’économie de batterie de bloquer les alertes](key:ahorro-bateria).

## Comment fait NexElder

[NexElder](/fr/) regroupe la configuration dans **« Préparer le téléphone »**. Cette étape le définit comme écran d’accueil et application Téléphone, puis demande une à une les autorisations nécessaires à chaque fonction. Ainsi, le [bouton SOS](key:sos) peut envoyer un SMS avec la position aux contacts d’urgence et les appeler l’un après l’autre.

Quelques points utiles à savoir :

- **La configuration reste sur le téléphone.** Pas de compte, pas de publicité, pas de statistiques d’utilisation.
- Seules les alertes envoyées à la famille quittent le téléphone, ainsi que ce qui est dit au compagnon Robi si vous l’utilisez.
- Dans le **Mode Aidant**, protégé par un mot de passe, les guides de configuration cochent d’un ✓ ce qui est déjà prêt. Vous voyez d’un coup d’œil s’il manque quelque chose.

## Parlez-en avec votre proche

Les autorisations ne sont pas qu’une affaire technique. Si l’application peut partager la position, **la personne âgée doit le savoir et être d’accord**. Expliquez-lui à quoi sert chaque chose avec des mots simples : « Si tu appuies sur le SOS, on reçoit un message qui dit où tu es. »

Élise, par exemple, a vérifié les autorisations avec son père, Marc, assis tous les deux à la table de la cuisine. Il a voulu savoir ce qu’elle voyait exactement. Une fois rassuré, il était bien plus serein que si tout avait été réglé dans son dos. Vous trouverez d’autres idées dans [veiller sur lui sans envahir sa vie privée](key:cuidar-sin-invadir).

Et n’oubliez pas : aucune application **ne remplace le 112** ni un service professionnel de téléassistance. Elle dépend de la batterie, du réseau et du maintien des autorisations.

## Liste de vérification rapide

Tous les quelques mois, ou après une grosse mise à jour du téléphone, vérifiez :

1. La position sur « Autoriser tout le temps » pour l’application de sécurité.
2. Les SMS, le téléphone et les contacts autorisés.
3. Les notifications et les alarmes activées.
4. « Supprimer les autorisations si l’appli n’est pas utilisée » désactivé.
5. L’économiseur de batterie sans restriction pour cette application.
6. Aucune application inconnue avec l’accessibilité ou la superposition.
7. Un essai de l’alerte, en prévenant d’abord les contacts.

## En résumé

Les autorisations d’une application de sécurité ne sont pas un caprice : elles permettent d’alerter, de dire où se trouve la personne et d’appeler quand il le faut. Acceptez celles qui ont du sens, méfiez-vous des autres, et revoyez-les de temps en temps avec votre proche. Si vous cherchez une application qui prépare tout pas à pas, jetez un œil à [NexElder](/fr/).
