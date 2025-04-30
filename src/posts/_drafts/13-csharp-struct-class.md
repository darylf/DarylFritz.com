---
title: "C#: Struct vs Class"
excerpt: "In C#, struct is a value type and class is a reference type. That distinction affects memory allocation, behavior on assignment, and performance."
category: Backend
tags: 
  - c#
---

## Core Differences

| Feature      | `struct`                         | `class`                          |
|--------------|----------------------------------|----------------------------------|
| Type         | Value type                       | Reference type                   |
| Memory       | Stored on the stack (typically)  | Stored on the heap               |
| Assignment   | Copied by value                  | Copied by reference              |
| Inheritance  | Cannot inherit from another type | Supports inheritance             |
| Nullability  | Non-nullable by default          | Can be `null`                    |
| Best for     | Small, lightweight data containers | Complex objects with behavior and identity |

## Quick Notes

- `struct` is ideal for simple data types where immutability and performance matter.
- `class` is better for anything with behavior, relationships, or shared state.
- Don’t overuse `struct`—large structs can hurt performance due to copy costs.
