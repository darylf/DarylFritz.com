---
title: "C# Garbage Collection: Large Object Heap (LOH) and Finalization Queue Explained"
excerpt: "An overview of how .NET’s Large Object Heap (LOH) and finalization queue work, and their impact on garbage collection."
category: Backend
tags: 
  - c#
  - .net
  - performance
---

In **.NET**, the **Large Object Heap (LOH)** stores large memory allocations (≥85KB), and the **finalization queue** manages objects with destructors (`finalizers`). Both can impact **C# garbage collection performance** if not handled carefully.

## What Is the Large Object Heap (LOH) in .NET?

| Detail            | Value |
|-------------------|-------|
| What goes here?   | Objects ≥ 85,000 bytes (e.g. large arrays, strings, images) |
| When collected?   | Only during **full (Gen 2)** garbage collections |
| Performance tips  | Large allocations are **expensive** and can **fragment the LOH** — prefer pooling or reuse |

### 🧠 Quick Tip:

In .NET Framework < 4.5.1, the LOH wasn't compacted. In modern .NET versions, you can enable **LOH compaction** manually.

## What Is the Finalization Queue in C#?

Also called the *finalization stack*, this queue holds objects with `finalizers` (destructors) before they are garbage collected.

| Detail            | Value |
|-------------------|-------|
| What goes here?   | Objects with a `finalizer` (e.g. `~MyClass()`) |
| What happens?     | Added to the **finalization queue**, finalized on a background thread |
| GC impact         | Finalizable objects take **longer** to collect (2+ GCs) |
| Best practice     | Use `IDisposable` and `using` blocks instead of destructors when possible |

### Finalizer Lifecycle (Simplified):

1. Object becomes GC-eligible → added to the finalization queue  
2. Finalizer runs (on background thread)  
3. GC reclaims the object in a future collection  

## Key Takeaways

- **LOH** holds large objects; it's **slower to collect** and prone to fragmentation.
- **Finalization queue** delays collection of objects with destructors.
- Prefer **`IDisposable` and `using`** to release unmanaged resources.
- Avoid frequent large allocations inside loops — they **bloat the LOH**.
