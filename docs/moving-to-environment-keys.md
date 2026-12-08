---
id: moving-to-environment-keys
title: Moving to environment keys
sidebar_position: 5
---

# Moving to environment keys

Flagpole issues one API key per environment. A **development key can't read production**, members can manage development keys without production access, and rotating one environment never touches the others.

If your project still uses a **project-wide key** (labeled *All environments (legacy)* in the API keys drawer), it keeps working. But it reads every environment, so a leak anywhere exposes production. This guide moves you over without downtime.

## Before you start

- You need to be an **owner or admin**, since only they can replace a project-wide key.
- Update your SDKs to the latest version, which reads the key's environment. With an older SDK, see [Older SDK versions](#older-sdk-versions).
- Note where the project-wide key is used: which apps and which environments.

## 1. Create the environment keys

Open **Projects › API keys** (the key icon on the project's row). In the **All environments (legacy)** section, click **Replace with environment keys**.

1. Flagpole creates a key for every environment that doesn't have one yet. Environments that already have a key keep it.
2. Choose how long the project-wide key keeps working: **24 hours**, **7 days** (default) or **30 days**. Until then, both keys work.
3. Copy each new key from the dialog. This is the only time they're shown.

## 2. Point each app at its environment's key

In each deployment, replace the project-wide key with the key of the environment it runs in. Usually that's one environment variable per deployment:

```bash
# staging deployment
FLAGPOLE_API_KEY=fp_live_…   # the Staging key
```

Your code doesn't change. **The key decides the environment**: an app using the staging key gets staging's flags, even if its SDK is configured with other `environments`.

## 3. Check that nothing still uses the old key

The project-wide key's card shows **when it was last used**. If it still gets traffic shortly before it expires, some app hasn't been switched yet.

- Need more time? Use **Change expiry** to extend it (up to 30 days from now).
- Everything moved? Use **Expire now**.

## If something breaks

Click **Keep using this key** on the project-wide key's card. It works again with no expiry, and the environment keys keep working too. This is available until **7 days after** the project-wide key expires.

## Older SDK versions

SDK versions without environment-key support don't read the key's environment. They filter flags by their own `environments` option, so set it to match the key:

```js
// older @flagpole/react with the staging key
<FeatureFlagProvider apiKey={stagingKey} environments={['staging']}>
```

This matters most for older React, React Native, Vue, Angular and Node.js SDKs: by default they only keep `development`, `staging` and `production`, so with a key for a custom environment (like `sit1`) they would load the flags and then filter all of them out.

## Related

- [Concepts › API keys](concepts#api-keys): protected environments and permissions
- [Concepts › Rotating a key](concepts#rotating-a-key)
