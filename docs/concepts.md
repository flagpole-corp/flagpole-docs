---
id: concepts
title: Concepts
sidebar_position: 3
---

# How Flagpole is organized

Everything in Flagpole sits in one hierarchy. Once you know it, the dashboard, the API keys and the SDK options all make sense.

```text
Organization            your company: team, roles, billing
└── Project             an app, a service, or a customer tenant
    ├── Environments    development, staging, production, …
    ├── Feature flags   the switches your code checks
    └── API keys        how your app connects to this project
```

## Organization

The organization is your company's account. It holds:

- **Your team** and each person's role (see [Roles and permissions](#roles-and-permissions))
- **Billing** and your plan's limits
- **All your projects**

Most companies have one organization. If you belong to several, switch between them from the dashboard.

## Projects

A project is **one thing you ship and control with flags**. It's usually one of these:

| A project can be…      | Example              |
| ---------------------- | -------------------- |
| An application         | `checkout-web`, `ios-app` |
| A backend service      | `payments-api`       |
| A customer (tenant) that runs its own deployment | `customer-globex` |

Each project has its own feature flags, its own environments and its own API keys. Flags never cross projects: a flag named `new-checkout` in `checkout-web` is unrelated to a flag with the same name in `ios-app`.

:::tip Projects and tenants
"Project" is only a name. If your company is organized by customer rather than by app, a project can stand for a tenant. Whether it *should* depends on how your tenants are deployed. See [Modeling your setup](modeling-your-setup).
:::

## Environments

Environments are the places a project's code runs. New projects start with `development`, `staging` and `production`. You can rename them, add your own (for example `sit1` or `qa`) and archive them from the **Projects** page.

Each flag lists the environments it's available in, and each SDK says which environments it's running in:

```js
<FeatureFlagProvider apiKey={key} environments={['production']}>
```

The SDK then loads only the flags meant for those environments. A flag with no environments set is available everywhere.

The same API key works in every environment. You don't need one key per environment.

## Feature flags

A feature flag is a named switch your code asks about:

```js
const isEnabled = useFeatureFlag('new-checkout')
```

- **Name**: the key your code uses. Letters, numbers, `-` and `_` only, and unique within the project. Keep it stable, since renaming it means changing your code.
- **On/off**: the main switch. When it's off, the flag is off for everyone. Changes reach connected apps within seconds, with no redeploy.
- **Environments**: where the flag is available (see above).
- **Targeting rules** (optional): conditions such as a percentage rollout, specific tenants, users or email domains, countries, devices or a time window, combined with AND/OR. See [How targeting rules work](#how-targeting-rules-work).

### How targeting rules work

Your app passes a **context** describing who is asking, and the SDK checks the flag's rules against it:

```js
await client.isFeatureEnabled('new-checkout', { userId: 'u-42', tenantId: 'globex', country: 'BR' })
```

A flag is on for a context when its main switch is on, it's available in the SDK's environment, and its rules match. A flag with no rules is on for everyone.

| Rule | Matches when |
| --- | --- |
| **User** | Every field you filled in matches: **Tenants** (`tenantId`), **User IDs** (`userId`), **User types** (`userType`), **Emails** (`email`, ignores case) and **Email domains** (the part of `email` after `@`; subdomains don't match). |
| **Percentage** | The user falls in the first N% of buckets. Bucketing uses `userId`, or another context key you choose, such as `tenantId` to roll out per customer. The same user always gets the same answer, and raising the percentage only adds users. |
| **Time** | `now` is after the start (inclusive) and before the end (exclusive), and, if set, the day of week and hour match in the rule's time zone. |
| **Location** | `country` (and `region`, if set) is in the list, or *not* in it for a deny list. |
| **Device** | `browser`, `os` and `version` are in their lists. *Mobile only* requires `mobile: true`. |

If the context lacks a value a rule needs, for example no `tenantId` for a Tenants rule, that rule doesn't match.

:::caution SDK support
Targeting rules are applied by the **Node.js**, **Python** and **Go** SDKs. The Java, .NET and PHP SDKs and the browser and mobile SDKs currently check only the on/off switch and environments, so a flag with rules is on for everyone there. Support for the other server SDKs is next. For browser and mobile apps, evaluate the flag on your server and pass the result to the frontend.
:::

## API keys

An API key connects your app to **one project**. It looks like `fp_live_…` and is created with the project. You'll find it under **Projects › API keys** or **Flags › Show API key**.

- Keep it in an environment variable or secret store, never in your repository.
- Each project's key only reads that project's flags.

### Rotating a key

Rotate a key when it may have leaked, when someone with access leaves, or on a regular schedule. Owners and admins can do this from **Projects › API keys › Rotate key**.

1. **A new key is issued immediately.**
2. **You choose when the old key stops working:** immediately, in 1 hour, 24 hours, 7 days or 30 days. Until then, **both keys work**, so you can roll the new key out to every app without downtime.
3. **While the old key is being phased out**, its card shows when it was last used, so you can see whether anything still depends on it. You can extend its expiry or expire it now.
4. **If something breaks, roll back.** This restores the old key and revokes the new one. Rollback is available until 7 days after the old key expires.

If you rotate because a key was **compromised**, choose that option. The old key stops working immediately, and it can never be restored by a rollback.

## Roles and permissions

Every member of an organization has one role:

| Action                                         | Owner | Admin | Member |
| ---------------------------------------------- | :---: | :---: | :----: |
| See all projects                               |  ✓    |  ✓    | Only projects they're added to |
| Create and edit flags, toggle flags            |  ✓    |  ✓    |   ✓    |
| Create projects and API keys                   |  ✓    |  ✓    |   ✓    |
| Rotate, roll back, expire or revoke API keys   |  ✓    |  ✓    |        |
| Invite people, change roles and project access |  ✓    |  ✓    |        |
| Remove people from the organization            |  ✓    |       |        |

## Next steps

- [Modeling your setup](modeling-your-setup): apps, services and tenants
- [Getting started](getting-started): your first flag, step by step
- Pick an SDK: [React](client/react), [Node.js](server/nodejs), [Python](server/python), [Go](server/go) and more in the sidebar
