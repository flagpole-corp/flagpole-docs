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

This is the default. Each app or service that's deployed on its own gets its own project, its own flags and its own API keys (one per environment).

Two apps that always ship together, like a web frontend and its backend-for-frontend, can share one project and its keys. Then a flag like `new-checkout` means the same thing on both sides.

## Many customers, one deployment (multi-tenant SaaS)

If all your customers use the same running app, **use one project for the app** and decide per customer with targeting rules.

Don't create a project per customer here. Every flag would then exist once per customer, and turning a feature on everywhere would mean flipping it in every project.

To turn a feature on for specific customers:

1. On the flag, add a **User targeting** rule and list the customers under **Tenants**, e.g. `globex; initech`.
2. Pass `tenantId` in the context when you check the flag:

```js
// Node.js
const enabled = await client.isFeatureEnabled('new-checkout', {
  tenantId: user.tenantId, // e.g. "globex"
  userId: user.id,
})
```

```python
# Python
enabled = client.is_feature_enabled("new-checkout", {"tenantId": user.tenant_id, "userId": user.id})
```

```go
// Go
enabled := client.IsEnabledFor("new-checkout", flagpole.EvalContext{"tenantId": acct.TenantID, "userId": user.ID})
```

To roll out gradually *across* customers instead, add a **Percentage** rule with attribute `tenantId`. Every user of a customer then gets the same answer, and raising the percentage brings in more customers.

:::note
Targeting rules, including Tenants, are applied by the Node.js, Python and Go SDKs today. The other server SDKs and the browser and mobile SDKs check only on/off and environments. For per-customer features in the browser, evaluate the flag on your server and pass the result to the frontend. See [How targeting rules work](concepts#how-targeting-rules-work).
:::

## Each customer has its own deployment

If every customer runs a separate install, such as a dedicated cluster, an on-premise copy or a separate database and release cycle, you have two good options.

**A. One project per customer**, e.g. `customer-globex` and `customer-initech`.

- Each customer gets its own flags and its own API keys, which keeps them fully isolated.
- Best when different teams manage different customers, or customers need strict separation.
- The trade-off: a flag that every customer needs has to be created in each project.

**B. One project, one environment per customer**, e.g. environments `globex` and `initech` in project `platform`.

- There's one list of flags, and each flag's **environments** decide which customers it's available to.
- Each install gets **its environment's API key**, and the key decides the environment, so an install only ever reads its own customer's flags:

  ```bash
  # Globex's install
  FLAGPOLE_API_KEY=fp_live_…   # the "globex" environment key
  ```

- Best when one team ships the same code to every customer and wants one place to manage flags.
- Each customer's key can be rotated or revoked without touching the others. Mark a customer's environment **protected** if only owners and admins should manage its key.
- A flag's on/off switch is shared across its environments. To change a feature for one customer, add that customer's environment to the flag or remove it.

## Things to avoid

- **A project per environment** (`app-dev`, `app-prod`): use environments instead. Otherwise you'll recreate every flag twice and juggle two keys.
- **A project per customer on a shared deployment**: see above. Use targeting rules.
- **Reusing a flag name for a different purpose**: your code reads flags by name. Archive the old flag and create a new one instead.

## Still unsure?

Start with one project per app. You can add environments and targeting rules at any time without changing your code. Splitting into more projects later only means handing new API keys to those apps.

Still on a project-wide key? See [Moving to environment keys](moving-to-environment-keys).

Questions about your setup: support@useflagpole.dev
