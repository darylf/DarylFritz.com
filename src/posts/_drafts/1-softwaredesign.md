---
title: "How to Write Code You Won’t Regret Six Months From Now"
excerpt: "Good software design isn't about today—it's about writing code that's easy to change, understand, and build on months from now."
category: Architecture & Design
tags:
  - software-design
  - architecture
  - oop
---

Most developers know when they’re looking at bad code, but it’s much harder to articulate what makes software design *good*. It’s not just about “code that works.” Good design makes code easy to change, safe to scale, and pleasant to work with—today and two years from now.

## The Three Pillars: Flexibility, Maintainability, Reusability

Flexibility, maintainability, and reusability aren't just abstract ideals; they're practical goals that, when applied correctly, make code more valuable over time.

- **Flexibility** means the code can adapt to change. A common technique is to depend on abstractions. For instance, instead of hard-coding a logger:

    ```java
    Logger logger = new FileLogger();
    ```

    you use a factory method:

    ```java
    Logger logger = LoggerFactory.getLogger();
    ```

    Now, swapping to a `CloudLogger` or `ConsoleLogger` doesn’t touch the business logic. It shifts the decision to configuration.

- **Maintainability** is the ability to modify code without breaking unrelated features. Following the **Single Responsibility Principle (SRP)** helps here: each class or function should have one reason to change. A `UserService` that handles both account creation and email notifications violates this. When you separate the responsibilities, future enhancements become easier.

- **Reusability** is achieved through abstraction and decoupling. A generic `CsvParser<T>` that works for any POJO is more reusable than a hard-coded `UserCsvImporter`.

## Why Tight Coupling Is a Time Bomb

Tight coupling creates ripple effects. One change triggers five others, none of which are obvious until your tests start failing, or worse, users start noticing bugs.

Below is a simplified example of tight coupling:

```java
public class UserController {
    public void registerUser(HttpRequest req, HttpResponse res) {
        String email = req.getParameter("email");
        Database.execute("INSERT INTO users ..."); // DB logic
        Email.send(email, "Welcome!");              // Notification logic
        res.send("User registered");
    }
}
```

This controller does *everything!* It handles the request, talks to the database, and sends the email. If we want to change how emails work, we risk breaking registration. Need to refactor the DB call? You’re touching HTTP logic too!

A better design:

```java
public class UserController {
    private final UserService userService;

    public void registerUser(HttpRequest req, HttpResponse res) {
        userService.register(req.getParameter("email"));
        res.send("User registered");
    }
}
```

Now, the controller only delegates. The internal logic is encapsulated, testable, and easier to maintain.

## Real-World Example: Payment Integration Done Right (and Wrong)

Let's say our e-commerce platform supports PayPal and Stripe. A poor design might handle it like this:

```java
if (gateway.equals("paypal")) {
    // PayPal logic
} else if (gateway.equals("stripe")) {
    // Stripe logic
}
```

Now imagine adding a third gateway. You'd have to edit this method, touch existing logic, and increase the risk of regressions. This design violates the **Open/Closed Principle (OCP)**: code should be open for extension, but closed for modification.

**Better Design (Strategy Pattern):**

```java
public interface PaymentGateway {
    void charge(Order order);
}

public class PayPalGateway implements PaymentGateway { ... }
public class StripeGateway implements PaymentGateway { ... }

public class PaymentService {
    private final Map<String, PaymentGateway> gateways;

    public void processPayment(String gatewayName, Order order) {
        gateways.get(gatewayName).charge(order);
    }
}
```

This version isolates each gateway into its own strategy. To add a new one, you implement `PaymentGateway` on a new class. This adheres to **Open/Closed Principle** and promotes loose coupling and high cohesion.

**Visual Representation** (imagine a simple flow diagram):

```
+--------------------+       +--------------------+
|  PaymentService    |-----> |  PayPalGateway     |
|                    |-----> |  StripeGateway     |
| uses gateway map   |-----> |  NewGateway        |
+--------------------+       +--------------------+
```

This pattern not only reduces bugs but also speeds up development and testing. Each gateway can be independently tested and deployed.

## Design Isn’t Free—But It Pays Dividends

Good design takes thought. Writing an interface or separating responsibilities takes longer than stuffing everything into one method. But the payoff is massive:

- **Faster onboarding**: New developers can understand the system faster.
- **Lower risk**: Changes affect fewer components, reducing bugs.
- **Better agility**: Adding features becomes additive, not invasive.

That said, **not every project needs layers of abstraction**. The right level of design depends on the system’s complexity and expected lifespan. A weekend script and a multi-year SaaS product should not be designed the same way.

## Takeaway: Good Design is a Business Decision

Good software design isn't just an engineering virtue—it’s a strategic advantage. It leads to faster time-to-market, lower development costs, and happier developers.

The next time you reach for a quick fix, pause. Ask yourself: *Will this make future changes easier or harder?*

Design not for today—but for six months from now, when your future self (or a teammate) has to revisit your code. They'll thank you.
