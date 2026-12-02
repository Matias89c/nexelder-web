---
key: permisos-explicados
title: "Safety app permissions on Android, explained"
description: "Safety app permissions on Android explained: why an app for older people asks for location, SMS, phone or accessibility, and how to check them."
date: 2026-11-27
tags: [safety app permissions, android app permissions, location all the time, sos app permissions, permissions for older people]
category: guide
shot: apps
---

You install a safety app on your mother’s phone and, suddenly, five or six windows pop up asking for permissions: location, SMS, calls, notifications… It is natural to hesitate. Does it really need all that? Is it safe to say yes?

The short answer: **a safety app needs some permissions to do its job**, because sending an alert, making a call or saying where someone is are all things Android protects. What matters is that each permission has a clear reason and that you know how to check it. Here is what each one is for and how to review them.

## Why Android asks permission for everything

Android separates what an app can do on its own from what needs your approval. Reading the location, sending a text message or making a call are sensitive actions, so the system asks first.

That is good news. It means **you are in control** and can take a permission away whenever you like. A trustworthy app explains why it asks for each thing, and it keeps working, with fewer features, if you say no to something that is not essential.

## The usual permissions and what they are for

### Location (and “Allow all the time”)

This lets an emergency alert say **where the person is**, usually with a map link. Features such as the local weather use it too.

Android offers several choices: “Allow only while using the app”, “Ask every time” and, on many phones, “Allow all the time”. An alert may go off with the screen off or the app closed, so **“all the time” is the option that makes sure the location is available**. With any other choice, the alert may go out without a location.

Being able to read the location does not mean the app is sending it to anyone. What matters is knowing **when** it is shared. We explain this in [sharing location with consent](key:compartir-ubicacion).

### SMS

This lets the app **send a text message alert** to the emergency contacts. Text messages have one big advantage: they arrive without mobile data or Wi-Fi, as long as there is signal.

Without this permission, the alert would depend on the internet, which is exactly what can fail at the worst moment.

### Phone and calls

This lets the app **call the emergency contacts automatically**, handle incoming calls or show who is calling on the full screen. If the app replaces the Phone app, Android will also ask you to choose it as the **default phone app**.

### Contacts

This lets the app show the family with name and photo, and lets you pick the emergency contacts without typing numbers by hand.

### Notifications

Since Android 13, apps have to ask before showing notifications. For a safety app they matter: **reminders for alarms, appointments or pending alerts** appear this way. If you refuse, some alerts may go unnoticed.

### Alarms and reminders

Recent versions of Android have a special permission to **schedule exact alarms**. It is what makes the pill reminder ring at nine o’clock sharp, not “roughly around nine”.

### Display over other apps (overlay)

This lets the app show a window **on top of whatever is on the screen**, such as an emergency countdown or an incoming call. It is a powerful permission: if an unknown app asks for it without a good reason, be suspicious.

### Accessibility

This is the most sensitive permission. An accessibility service can **read what is on the screen and act on the user’s behalf**. It was designed to help people with disabilities, and some legitimate apps use it for specific features.

But it is also the one fraudulent apps want most. A practical rule: **only turn on accessibility for apps you know, downloaded from Google Play, and only when you understand why they want it**. If an app someone recommended over the phone asks for accessibility, stop and check with someone you trust.

## Signs that a permission makes no sense

Always ask yourself: does this feature need this? Some warning signs:

- A torch app or a game that asks for SMS, calls or accessibility.
- An app that stops working completely if you refuse a permission unrelated to its main job.
- Hurry or pressure: “turn this on now or you will lose your account”.
- Apps installed from a link received in a message, outside Google Play.

In a safety app, on the other hand, location, SMS and phone fit what it promises: alert, say where you are and call.

## How to check permissions on Android

The names change by brand, but on most phones the path is similar.

### See the permissions of one app

1. Open **Settings**.
2. Go to **Apps** (sometimes “Applications” or “App management”).
3. Find the app and tap **Permissions**.
4. You will see what is allowed and what is not. Tap each one to change it.

### See which apps use a permission

On many phones with Android 12 or later: **Settings → Privacy → Permission manager**. There you choose, for example, “Location” and see every app that has it. It is the quickest way to spot something odd.

### Special permissions

Overlay, exact alarms and a few others live somewhere else: **Settings → Apps → Special app access** (or “Special permissions”). Accessibility is checked in **Settings → Accessibility**, under installed or downloaded apps.

## The detail almost nobody checks: permissions that remove themselves

Android can **automatically remove permissions from apps that are not opened** for a while. On most phones it shows on the app’s page as “Remove permissions if app is unused” or “Pause app activity if unused”.

For a safety app the person hardly ever opens by hand, this can be a problem: one day the alert stops working and nobody notices. **Turn that option off** for the safety app.

Battery saving can do something similar, holding back alarms and alerts in the background. We go through it step by step in [how to stop battery saving from blocking alerts](key:ahorro-bateria).

## How NexElder handles it

[NexElder](/en/) groups the setup in **“Set up the phone”**: it makes itself the home screen and the Phone app, and asks for the permissions each feature needs as it goes. That way, for example, the [SOS button](key:sos) can send a text message with the location to the emergency contacts and call them one after another.

A few things worth knowing:

- **The configuration stays on the phone.** There are no accounts, no ads and no analytics.
- Only the alerts to the family leave the phone and, if the Robi companion is used, what is said to it.
- In **Caregiver Mode**, protected by a password, the setup guides mark with ✓ what is already done, so you can see at a glance if anything is missing.

## Talk it through with your relative

Permissions are not only a technical matter. If the app can share the location, **the older person should know and agree**. Explain what each thing is for in simple words: “If you press SOS, we get a message saying where you are.”

Elena, for example, went through the permissions with her father, Marcos, sitting side by side. He wanted to know exactly what she would be able to see. Once he understood, he felt far more at ease than if she had set it up behind his back. You will find more ideas in [caring without intruding on their privacy](key:cuidar-sin-invadir).

And remember: no app **replaces 112 (or your local emergency number, such as 999 or 911)** or a professional personal alarm service. It depends on battery, signal and the permissions staying switched on.

## Quick review checklist

Every few months, or after a big phone update, check:

1. Location set to “Allow all the time” for the safety app.
2. SMS, phone and contacts allowed.
3. Notifications and alarms switched on.
4. “Remove permissions if app is unused” turned off.
5. Battery saving not restricting that app.
6. No unknown app with accessibility or overlay access.
7. A test alert, after letting the contacts know first.

## In short

The permissions a safety app asks for are not a whim: they let it alert, say where the person is and call when needed. Accept the ones that make sense, be wary of the ones that do not, and review them now and then with your relative. If you are looking for an app that prepares everything step by step, take a look at [NexElder](/en/).
