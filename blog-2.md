# How TypeScript Generics Enable Strictly Typed and Reusable Code

## Introduction

Sometimes we want to write a function or class that works with many different types, not just one. The easy way is to use `any`, but that turns the type checker off entirely. Generics provide a way to write flexible, reusable code while keeping TypeScript fully aware of what type is being used.

---

## The Main Idea

Without Generics, a general-purpose function loses all type information:

```typescript
function first(arr: any[]): any {
  return arr[0]; // TS doesn't know what this returns
}
```

With a Generic, the type is preserved:

```typescript
function first<T>(arr: T[]): T {
  return arr[0];
}

const num = first([1, 2, 3]);        // TS knows number
const str = first(["a", "b", "c"]); // TS knows string
```

---

## Generic Interfaces

Generics work on interfaces too. This is useful when the overall structure is always the same, but the data inside can vary:

```typescript
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

type UserResponse    = ApiResponse<User>;
type ProductResponse = ApiResponse<Product[]>;
```

Now `UserResponse.data` is typed as `User`, and `ProductResponse.data` is `Product[]`.

---

## Constraints: Setting a Minimum Requirement

Using `extends` can restrict what types are allowed. This tells TS that `T` must at least have certain fields:

```typescript
interface HasId {
  id: string | number;
}

function findById<T extends HasId>(items: T[], id: string | number): T | undefined {
  return items.find(item => item.id === id);
}
```

The function works for any type that has an `id` like `User`, `Product`, `Order`, etc., and TS will catch it at compile time if something is passed that doesn't.

---

## Generic Classes

Classes can be generic too, which is useful for building reusable components:

```typescript
class Repository<T extends HasId> {
  private items: T[] = [];

  add(item: T): void { this.items.push(item); }

  findById(id: string | number): T | undefined {
    return this.items.find(item => item.id === id);
  }
}

const userRepo = new Repository<User>();
```

---

## Conclusion

Generics allows us to write something once and use it with any type without losing type safety in the process. Instead of duplicating logic or reaching for `any`, we just parameterize the type and let TS handle the rest.