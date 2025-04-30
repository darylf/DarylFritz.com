---
title: "C#: Abstract Class — What You Can and Can't Do"
excerpt: "Abstract classes in C# can’t be instantiated, but can contain a mix of implemented and abstract methods."
category: Backend
tags: 
  - c#
  - oop
---

Abstract classes act as partially-implemented templates. You define shared logic and force certain overrides

## Abstract Class Basics

| Feature                           | Supported? | Notes |
|----------------------------------|------------|-------|
| Instantiate abstract class       | ❌ No       | Abstract classes must be inherited, not directly instantiated. |
| Public methods                   | ✅ Yes      | Available to all, including outside code. |
| Private methods                  | ✅ Yes      | Internal helper methods, not accessible by subclasses. |
| Protected methods                | ✅ Yes      | Accessible to subclasses. |
| Abstract methods (no body)       | ✅ Yes      | Must be `public` or `protected` and overridden in subclasses. |
| Mixed methods (some abstract, some implemented) | ✅ Yes | Common pattern for base class logic + required overrides. |

## Example

```csharp
abstract class Shape {
    public void Draw() => SetupCanvas();  // Regular public method
    private void SetupCanvas() { }        // Private helper
    protected abstract void Render();     // Abstract method to implement
}
```

- ❌ `new Shape()` → Compilation error
- ✅ Subclass must implement `Render()`
