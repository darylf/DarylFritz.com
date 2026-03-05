---
title: ".NET Core vs .NET"
excerpt: ".NET Core was the cross-platform successor to .NET Framework. Today, everything is unified under .NET 5 and later."
category: Backend
tags: 
  - c#
  - migration
  - comparison
---

## Core Differences

| Feature        | .NET Framework              | .NET Core / .NET (5+)               |
|----------------|-----------------------------|-------------------------------------|
| Platform       | Windows-only                | Cross-platform (Windows, macOS, Linux) |
| App Types      | Desktop, Web (ASP.NET), WCF | Web, APIs, console, cloud, microservices |
| Performance    | Lower, less optimized       | High performance, optimized runtime |
| Modern Support | Legacy (up to .NET 4.8)     | Actively maintained (latest is .NET 8) |
| Open Source    | Partially                   | Fully open source                   |
| Future         | No new features planned     | All new development is in .NET (Core 3.1 → 5 → 6 → 7 → 8...) |

## Timeline

- **.NET Framework**: The original Windows-only runtime. Still supported for older desktop and enterprise apps.
- **.NET Core**: Introduced in 2016 as the lightweight, cross-platform alternative.
- **.NET 5+**: The future of .NET—merging Core and Framework into a single, unified platform.

## Summary

- Use **.NET Core or .NET 6+** for all new development.
- Use **.NET Framework** only if you’re maintaining legacy Windows apps (e.g. WinForms, WPF with full .NET API dependencies).
