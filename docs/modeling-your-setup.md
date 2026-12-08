---
id: modeling-your-setup
title: Modeling your setup
sidebar_position: 4
---

# Modeling your setup: apps, services and tenants

Flagpole gives you three building blocks: **projects**, **environments** and **targeting rules** (see [Concepts](concepts)). Most setups fit one of the patterns below. Picking the right one early saves you from copying flags around later.

## The short version

| Your situation | Use |
| --- | --- |
| One app or service | One project |
| Several apps or services that ship separately | One project each |
| Many customers on **one shared deployment** (multi-tenant SaaS) | One project, and target customers with rules |
| Each customer has **its own deployment** (single-tenant installs) | One project per customer, or one environment per customer |
| dev / staging / production | Environments, not projects |

## One project per app or service

This is the default. Each app or service that's deployed on its own gets its own project, its own flags and its own API key.

Two apps that always ship together, like a web frontend and its backend-for-frontend, can share one project and one key. Then a flag like `new-checkout` means the same thing on both sides.

## Many customers, one deployment (multi-tenant SaaS)

If all your customers use the same running app, **use one project for the app** and decide per customer with targeting rules.

Don't create a project per customer here. Every flag would then exist once per customer, and turning a feature on everywhere would mean flipping it in every project.

To roll a feature out to specific customers, add a **User** targeting rule to the flag. There's no dedicated tenant field yet, so set the **user type** to your tenant ID, and send that from your server SDK:

```js
// Node.js
const enabled = await client.isFeatureEnabled('new-checkout', {
  userId: user.id,
  userType: user.tenantId, // e.g. "globex"
})
```

Then, on the flag, target user type `globex` (or several tenants). The **email domain** rule also works if each customer's users share a company domain.

:::note
Targeting rules are evaluated by the server SDKs. The browser and mobile SDKs currently read only a flag's on/off state. For per-customer features in the browser, evaluate the flag on your server and pass the result to the frontend.
:::

## Each customer has its own deployment

If every customer runs a separate install, such as a dedicated cluster, an on-premise copy or a separate database and release cycle, you have two good options.

**A. One project per customer**, e.g. `customer-globex` and `customer-initech`.

- Each customer gets its own flags and its own API key, which keeps them fully isolated.
- Best when different teams manage different customers, or customers need strict separation.
- The trade-off: a flag that every customer needs has to be created in each project.

**B. One project, one environment per customer**, e.g. environments `globex` and `initech` in project `platform`.

- There's one list of flags, and each flag's **environments** decide which customers it's available to.
- Each install's SDK names its own environment:

  ```js
  new FlagpoleClient({ apiKey: process.env.FLAGPOLE_API_KEY, environments: ['globex'] })
  ```

- Best when one team ships the same code to every customer and wants one place to manage flags.
- All customers share the project's API key, and a flag's on/off switch is shared across its environments. To change a feature for one customer, add that customer's environment to the flag or remove it.

## Things to avoid

- **A project per environment** (`app-dev`, `app-prod`): use environments instead. Otherwise you'll recreate every flag twice and juggle two keys.
- **A project per customer on a shared deployment**: see above. Use targeting rules.
- **Reusing a flag name for a different purpose**: your code reads flags by name. Archive the old flag and create a new one instead.

## Still unsure?

Start with one project per app. You can add environments and targeting rules at any time without changing your code. Splitting into more projects later only means handing new API keys to those apps.

Questions about your setup: support@useflagpole.dev
