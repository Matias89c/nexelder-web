# NexElder article guide

Rules for every article in `src/content/articles/<lang>/<slug>.md`. Read it fully before writing.

## Who reads

Two audiences, always both in mind:

1. **Families and caregivers** (adult children, grandchildren, home carers, social workers, pharmacists, day-centre staff). They search Google, compare options and **recommend** the app. Most articles speak to them directly, in the same form of address as the existing articles of that language folder (read one first): Spanish «tú», warm and close; pt-PT formal third person («o seu familiar»); German «Sie»; French «vous»; Catalan, Italian and English as in their existing articles.
2. **Older people** themselves, who may read slowly or with large text. Write so they can follow too.

## Voice and quality

- Warm, close, calm, practical. Like a nurse who is also a good friend. Never alarmist, never patronising: say «persona mayor», never «abuelito», «viejo» or «anciano» (in Italian «anziano» is the normal word and fine).
- Each article answers **one real question** someone types into Google, and answers it in the first two paragraphs. Then goes deeper with concrete steps.
- Useful even for someone who never installs NexElder: general advice first, NexElder appears where it genuinely solves the problem (usually 1–3 mentions, one section at most). No hard selling, no superlatives («la mejor app del mundo»).
- Concrete: real menu names in Android (they vary by brand: say so: «en la mayoría de móviles: Ajustes → …»), checklists, short examples with names (Carmen, Elena, Marcos, Ana…).
- **Never invent** statistics, studies, laws, prices, quotes, testimonials, awards, user numbers or partnerships. No medical advice beyond common sense; for health topics recommend consulting the doctor or pharmacist. For public services and legal aids, describe in general terms and tell the reader to check with their local social services; do not cite amounts, article numbers or deadlines.
- Safety disclaimer whenever emergencies appear: a phone app **does not replace 112** (or the local emergency number) or professional telecare.
- Short paragraphs (2–4 sentences), sentences under ~25 words, plenty of `##` headings that are questions or clear actions, bullet lists and numbered steps. One table only if it really helps.
- Length: **1,000–1,500 words** of body text.

## What NexElder really is (the only facts you may claim)

- Android app (Android 9 or later, any brand, no root, no special phone) installed from **Google Play**, **one-time payment**, no subscriptions, no ads, no in-app purchases, no accounts, no analytics. Never state a price.
- It replaces the **home screen (launcher)** and the **Phone app**. «Preparar el móvil» sets it as home screen and phone app and asks for permissions. «Salir del Modo Fácil» in Caregiver Mode lets you pick another home screen at any time.
- Home: greeting with the person's name («Hola, Carmen»), date and time, the weather where the phone is, **family**: up to 6 people with photo, as cards or round icons; each one can call, WhatsApp call or video call. Up to **22 apps** chosen and ordered by the caregiver. Red **SOS** button and **Ayuda** button always visible.
- Text size up to «Enorme», high-contrast theme, texts read aloud.
- Apps included, large and simple: Phone XL (contacts, recents, big keypad; full-screen incoming call with speaker and mute), Messages (family pinned at the top, big bubbles, quick replies like «Estoy bien 👍»), Camera and Photos (by month; Send, Wallpaper, Delete), Weather (7 days), Clock and Calendar (alarms named «Pastillas», «Médico»; appointments warned the day before; ring even in silent mode; birthdays), Radio (Spanish and worldwide stations, through the speaker), Games (Mahjong, solitaire, sudoku, chess, brisca and more, no ads, with hints), Where am I (sends location by SMS or WhatsApp with a Google Maps link), Files (PDFs, photos and documents received, with a recycle bin), simple Settings (torch, volume, brightness, text size), 7 languages (es, ca, en, it, fr, de, pt; follows the phone language).
- **SOS**: 5 presses of the power button within 4 seconds, or the red button, also with the screen locked → 5-second countdown with «Fue sin querer» to cancel → SMS with location to up to 5 SOS contacts and chained calls on speaker. During the first hour after an alert, a call from an authorised caregiver is answered automatically on speaker.
- **Inactivity alert**: if the phone is not used for the time the family chooses, an alert is sent; it respects rest hours.
- **Ring the phone**: plays at full volume for a minute, even in silent mode, and shows who is looking for it.
- **Caregiver Mode** (Modo Cuidador / Caregiver Mode / Mode Aidant / Modalità Assistenza / Betreuermodus / Mode Cuidador (ca: Mode Cuidador) / Modo Cuidador (pt)): protected by its own password; there the family sets up name, family, apps, theme, SOS contacts, alerts. Setup guides with ✓ marks.
- **Remote commands** with the person's consent: from any phone, also from **iPhone** using the web **caregiver panel** (`/cuidador/`, can be added to the iPhone home screen). Commands go by **WhatsApp protected with a PIN**: ask for location (Google Maps link), battery, last activity and open alerts, «ring the phone», and «call me» (the home screen shows «Ana te pide que la llames»).
- **Robi**: a talking robot companion. Voice conversation in short sentences, remembers grandchildren's names and appointments, suggests memories, sayings and recipes, encourages calling the family, says it is an AI and warns about possible scams. It can set alarms («Recuérdame la pastilla a las nueve»), add calendar appointments and open apps («Pon la radio»). It needs the family's **own API key** from an AI service (Anthropic, OpenAI or DeepSeek), contracted separately. What is said to Robi goes to that service.
- Privacy: the configuration stays on the phone; keys are stored encrypted with the Android Keystore; only the alerts to the family and what is said to Robi leave the phone.
- Works offline: calls, SOS by SMS, clock, calendar, games. Needs internet: radio, weather, Robi, WhatsApp commands.
- Does **not** have: fall detection, heart-rate or health sensors, GPS tracking history, geofencing, medication dispensers, a web dashboard with history, an iOS version for the older person, a free version or trial. Never claim these.

## File format

```markdown
---
key: <given key>
title: "<max 58 characters, no « · NexElder»>"
description: "<120–160 characters, includes the main search phrase, ends with a full stop>"
date: 2026-11-27
tags: [<3–5 lowercase search phrases in that language>]
category: <given category>
shot: <given shot>
---

<intro paragraph(s): answer the question directly>

## ...
```

- Quote `title` and `description` with double quotes; never put a double quote inside them (use «» or ’ instead).
- Never write an `# H1` in the body (the page adds it). Start sections with `##`, sub-sections `###`.
- End with a short `## En resumen` (or the equivalent heading used by the existing articles in that language) that closes with a soft, natural mention of NexElder linked to the language home.
- Slug (= file name): lowercase ASCII, words joined with hyphens, no accents, 3–7 words, containing the main search phrase of that language. Unique in its folder.

## Links

- Language home: `/` (es), `/en/`, `/ca/`, `/it/`, `/fr/`, `/de/`, `/pt/`. Link «NexElder» to it 1–2 times.
- Other articles: **always** with `key:` links, e.g. `[el botón SOS](key:sos)`. The build turns them into the right URL for the article’s language. Include **2–4** such links to related keys from the list below, inside natural sentences. Never write article URLs by hand.
- Caregiver panel: `/cuidador/`. Privacy policy: `/privacidad.html`.
- No external links.

## Translations

The other languages are **adaptations** of the Spanish article, not word-for-word translations: same key, category, shot, date, structure and links (`key:` links unchanged), natural idiomatic text, its own SEO title, description, tags and slug in that language as people really search for it there. Adapt country-specific things: Spanish-only services or examples become general («los servicios sociales de su municipio» → the local equivalent wording); in English mention «112 (or your local emergency number, such as 999 or 911)»; keep 112 in the EU languages. Keep the product names of the app as listed above for that language. Match the tone of the existing articles in that folder.

## Keys (for `key:` links)

| key | topic (Spanish) |
| --- | --- |
| setup | Cómo configurar un móvil Android para una persona mayor |
| sos | Botón SOS en el móvil para personas mayores |
| distance | Cuidar a distancia a un familiar mayor que vive solo |
| primeros-pasos | Cómo instalar y preparar NexElder paso a paso |
| modo-cuidador | Modo Cuidador: proteger los ajustes del móvil de un mayor |
| launcher-vs-movil | Launcher para mayores o móvil para mayores: cuál elegir |
| apps-imprescindibles | Qué aplicaciones dejar en el móvil de una persona mayor |
| contactos-foto | Contactos con foto: que reconozca a quién llama |
| cuidar-desde-iphone | Cuidar a un familiar con Android desde un iPhone |
| salir-launcher | Cómo quitar un launcher y volver al inicio normal |
| permisos-explicados | Permisos de una app de seguridad: qué pide y por qué |
| ahorro-bateria | El ahorro de batería bloquea alarmas y avisos: cómo evitarlo |
| manos-temblorosas | Móvil y manos temblorosas: ajustes para temblor o artrosis |
| deteccion-caidas | Detección de caídas en el móvil: qué funciona y qué no |
| teleasistencia-o-app | Teleasistencia o app en el móvil: diferencias |
| aviso-inactividad | Aviso de inactividad: saber que está bien sin llamar |
| compartir-ubicacion | Compartir la ubicación de un mayor con su consentimiento |
| estafas-telefonicas | Estafas telefónicas a mayores: cómo reconocerlas |
| estafa-hijo-whatsapp | La estafa del «hola mamá» por WhatsApp: cómo evitarla |
| movil-perdido | Qué hacer si una persona mayor pierde el móvil |
| deterioro-cognitivo | Móvil para personas con deterioro cognitivo leve |
| bloquear-spam | Cómo bloquear llamadas comerciales y spam a un mayor |
| ficha-medica | Ficha médica de emergencia en Android: cómo prepararla |
| calor-mayores | Ola de calor y personas mayores: rutinas con el móvil |
| vivir-solo-seguridad | Seguridad para mayores que viven solos: lista práctica |
| sobrecarga-cuidador | Sobrecarga del cuidador: cómo repartir el cuidado |
| convencer-padres | Cómo convencer a tus padres de usar un móvil nuevo |
| ensenar-movil | Cómo enseñar a usar el móvil a una persona mayor |
| cuidar-sin-invadir | Cuidar sin invadir: privacidad y consentimiento |
| servicios-sociales | Ayuda a domicilio para mayores: cómo informarse |
| residencia-o-casa | Seguir en casa o ir a una residencia: cómo decidir |
| ingreso-hospital | Ingreso en el hospital de un mayor: mantener el contacto |
| guia-cuidadoras | Para cuidadoras y auxiliares: preparar el móvil del usuario |
| profesionales-recomendar | Recomendar tecnología a mayores: guía para profesionales |
| centros-dia | Tecnología en centros de día y residencias: buenas prácticas |
| soledad | Soledad no deseada en mayores: señales y cómo ayudar |
| recordatorio-medicacion | Recordatorios de medicación en el móvil: cómo ponerlos |
| citas-medicas | No olvidar las citas médicas: calendario y avisos |
| asistente-voz-ia | Asistentes de voz con IA para mayores: usos y cuidados |
| juegos-memoria | Juegos en el móvil para ejercitar la memoria |
| radio-movil | Cómo escuchar la radio en el móvil sin auriculares |
| videollamadas | Videollamadas con los nietos: cómo hacerlas fáciles |
| whatsapp-mayores | WhatsApp para personas mayores: fácil y seguro |
| fotos-abuelos | Compartir fotos con los abuelos de forma sencilla |
| perdida-audicion | Pérdida de audición y móvil: ajustes que ayudan |
| baja-vision | Baja visión y móvil: ajustes que marcan la diferencia |
| comprar-movil | Qué móvil Android comprar para una persona mayor |
| teclas-o-smartphone | Móvil de teclas o smartphone para una persona mayor |
| regalar-movil | Regalar un móvil a los abuelos: déjalo listo antes |
| rutina-diaria | Rutinas diarias que dan tranquilidad a mayores y familias |
| tiempo-salir | Consultar el tiempo antes de salir: por qué importa |
| wifi-datos | Wi-Fi y datos móviles para una persona mayor |
| documentos-movil | Recibir y abrir documentos en el móvil: recetas e informes |
