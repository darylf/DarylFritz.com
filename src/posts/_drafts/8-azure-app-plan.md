---
title: "Azure: Subscription, App Plan, App Service Environment, App Service — Explained"
category: Infrastructure
tags: 
  - azure
  - cloud
  - infrastructure
  - app-service
  - deployment
excerpt: "Understand how Azure structures your apps — from Subscriptions and App Plans to App Services and optional isolated environments."
---

Azure’s App hosting model is layered. You need a Subscription to pay for resources, an App Service Plan to define the compute, and an App Service to run your app. Optionally, you can isolate everything with an App Service Environment.

## How They Fit Together

| Component              | What It Does                                                                 |
|------------------------|------------------------------------------------------------------------------|
| **Subscription**       | Billing container. Everything (services, apps, resources) lives under a subscription. |
| **App Service Plan**   | Defines **compute resources** (CPU, memory, scaling) used to run one or more App Services. |
| **App Service**        | The actual **web app, API, or function** you deploy. Runs inside an App Service Plan. |
| **App Service Environment (ASE)** | An **isolated**, high-scale, network-controlled environment for running App Services. Mostly for enterprise or security-sensitive use cases. |

## Relationship Flow

```plaintext
[Subscription]
    └── [App Service Plan] ← contains the compute (VMs)
          └── [App Service(s)] ← your apps (e.g., web, API)
    └── [App Service Environment] (optional)
          └── [App Service Plan] ← runs on dedicated, isolated infrastructure
                └── [App Services]
```

## Key Notes

- **App Service Plan** = shared VM pool for your apps.
- Multiple **App Services** (apps) can run in the same plan *if you want to save costs*.
- **App Service Environment (ASE)** gives *network isolation, private IPs, VNet integration*, and high scale—at a higher cost.
- Each **App Service** runs within a single App Service Plan, but can scale independently via slots, autoscaling, etc.

## Summary

- **Subscription** = what you pay under.
- **App Service Plan** = what your apps run on (shared compute).
- **App Service** = your deployed app (Web/API/Function).
- **ASE** = optional, for private, high-scale, secure environments.
