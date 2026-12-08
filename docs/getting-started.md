---
id: getting-started
title: Getting Started
sidebar_position: 2
---

# Getting Started with Flagpole

This guide takes you from a new account to a working feature flag in your app.

## Core concepts in 30 seconds

- **Organization**: your company. It holds your team, roles and billing.
- **Project**: one app, service or customer tenant. It has its own flags and its own API key.
- **Environments**: where a project runs (`development`, `staging`, `production`, or your own).
- **Feature flags**: named switches your code checks, with optional targeting rules.
- **API key**: connects your app to one project. One key works in every environment.

Read [Concepts](concepts) for the details, and [Modeling your setup](modeling-your-setup) if you're unsure what a project should be. This matters especially for multi-tenant products.

## The fastest way: guided setup

After signing in, open **Onboarding** from the dashboard. It walks you through:

1. Creating a project (its API key is created with it)
2. Checking its environments
3. Creating your first flag
4. Installing an SDK, with your key and flag already filled in. The page shows **Connected** once your app makes its first request.
5. Turning the flag on and seeing it change

## Doing it by hand

### 1. Create a project

1. Go to **Projects** and click **Create Project**.
2. Give it a name, like `checkout-web`.
3. Every new project starts with `development`, `staging` and `production`. To change them, click the **Environments** icon on the project's row.

### 2. Get the API key

Open **Flags**, select the project and click **Generate API Key** (or **Show API Key** if it already has one). You can also manage keys, including rotating them, from the key icon on the project's row in **Projects**.

Store the key in an environment variable such as `FLAGPOLE_API_KEY`, and never commit it.

### 3. Create a flag

In **Flags**, click **Create Flag**. The **name** is what your code uses, e.g. `new-checkout`. Choose the environments it's available in. New flags start **off**.

### 4. Check the flag in your code

Install the SDK for your stack and ask for the flag by name. For example, in React:

```jsx
import { FeatureFlagProvider, useFeatureFlag } from '@flagpole/react'

<FeatureFlagProvider apiKey={import.meta.env.VITE_FLAGPOLE_API_KEY} environments={['development']}>
  <App />
</FeatureFlagProvider>

const isEnabled = useFeatureFlag('new-checkout')
```

Then turn the flag on in the dashboard. Connected apps pick up the change within seconds.

## Troubleshooting

1. **"Invalid API key" (401)**

   - Check that the key starts with `fp_live_` and that the environment variable is set where the app runs.
   - The key may have been rotated or revoked. In **Projects › API keys**, check its status. An *Expired* or *Revoked* key no longer works.
   - Keys belong to one project. Make sure you're using the key of the project that has the flag.

2. **Flag is always off**

   - The flag's main switch must be on.
   - The flag must be available in the environment your SDK uses. Compare the flag's **environments** with the `environments` you pass to the SDK.
   - The name in code must match the flag's name exactly.
   - If the flag has targeting rules, the context you pass must match them. For example, a Tenants rule needs `tenantId` in the context. Rules are applied by the Node.js, Python and Go SDKs. See [How targeting rules work](concepts#how-targeting-rules-work).

3. **Provider missing (React, Vue, Angular)**

   - Make sure the `FeatureFlagProvider` (or plugin) wraps your whole app, and that there's only one.

## SDKs

- Client: [React](client/react), [Angular](client/angular), [Vue](client/vue), [React Native](client/react-native), [Flutter](client/flutter), [Swift](client/swift), [Kotlin](client/kotlin)
- Server: [Node.js](server/nodejs), [Python](server/python), [Go](server/go), [Java](server/java), [.NET](server/dotnet), [PHP](server/php)

## Need help?

Contact support at support@useflagpole.dev
