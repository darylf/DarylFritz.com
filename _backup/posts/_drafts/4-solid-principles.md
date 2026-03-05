---
title: "SOLID Principles"
excerpt: "The SOLID principles are foundational design guidelines that promote clean, maintainable, and extensible object-oriented code."
category: Architecture & Design
tags: 
  - oop
  - software-design
---

## Core Ideas

| Principle | Name | Summary |
| --------- | ---- | ------- |
| S | Single Responsibility Principle | A class should have only one reason to change. (Do one thing, and do it well.) |
| O | Open/Closed Principle | Software entities should be open for extension but closed for modification. (Extend behavior without altering existing code.) |
| L | Liskov Substitution Principle | Subtypes must be substitutable for their base types. (Derived classes should be usable without knowing the difference.) |
| I | Interface Segregation Principle | Clients shouldn't be forced to depend on methods they don’t use. (Prefer many small, specific interfaces over one large general-purpose interface.) |
| D | Dependency Inversion Principle | High-level modules should not depend on low-level modules; both should depend on abstractions. (Depend on interfaces, not concrete implementations.) |

## Quick Real-World Analogies

- **SRP:** A remote with too many buttons = bad. A separate remote for lights, fans, and AC = good.
- **OCP:** Instead of changing the TV's internals to support Netflix, add an HDMI port to plug in a streaming device.
- **LSP:** A square should be usable wherever a rectangle is used if it behaves like a rectangle.
- **ISP:** A vending machine with a coin slot only if it’s coin-operated — not card or cash options users don’t need.
- **DIP:** Use a universal plug adapter (interface) so any country’s plug (implementation) works with it.
