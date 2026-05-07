# How `Pick` and `Omit` Keep TypeScript Code DRY

## Introduction

When dealing with a large interface, different parts of an app often only need a few of its fields. The naive solution is to manually redeclare those fields in a new interface, but then two places need to update whenever something changes. `Pick` and `Omit` can solve this by allowing creation of a smaller type directly from an existing one, so there is always one source of truth.

---

## `Pick`: Keeping Only What's Needed

`Pick<T, K>` creates a new type with only the fields named.

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  role: "admin" | "member";
}

type PublicUser = Pick<User, "id" | "name" | "role">;
```

---

## `Omit`: Remove What's Not Needed

`Omit<T, K>` does the opposite of `Pick`, it keeps everything except the fields named.

```typescript
type SafeUser = Omit<User, "passwordHash">;
```

---

## Why This Keeps Code DRY

Both types stay linked to the original interface. If a field is added or renamed on `User`, every type derived from it updates automatically.

```typescript
interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  createdAt: Date;
  updatedAt: Date;
}

type ProductFormData = Omit<Product, "id" | "createdAt" | "updatedAt">;
type ProductSummary = Pick<Product, "id" | "name" | "price">;
```

There is one definition of `Product`. Everything else is derived from it.

---

## Conclusion

`Pick` and `Omit` lets one use only what's needed from a master interface without copy-pasting fields. The types stay in sync automatically.