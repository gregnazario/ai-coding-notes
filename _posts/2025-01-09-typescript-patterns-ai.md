---
layout: single
title: "TypeScript Patterns for AI Coding"
date: 2025-01-09
tags: [typescript, patterns, ai]
categories: [tips]
---

## Introduction

TypeScript's type system and tooling make it particularly well-suited for AI-assisted development. Understanding how to effectively prompt AI tools for TypeScript development can significantly improve code quality and development speed.

## TypeScript-Specific Prompting

### 1. Type-First Prompts

Always start with type definitions:

```typescript
// Instead of: "Create a user management function"
// Use: "Create a user management function with these types:
interface User {
  id: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: Date;
}

interface CreateUserRequest {
  email: string;
  role: 'admin' | 'user';
}"
```

### 2. Strict Mode Prompts

Specify TypeScript configuration:

```typescript
"Create this component with TypeScript strict mode enabled:
- No implicit any types
- Strict null checks
- No unused variables
- Proper return type inference"
```

### 3. Framework-Specific Patterns

#### React with TypeScript

```typescript
"Create a React component with TypeScript:
- Use functional components with hooks
- Define proper props interface
- Include forwardRef if needed
- Use proper event handler types
- Include children prop typing"
```

#### Node.js with TypeScript

```typescript
"Create an Express route handler with TypeScript:
- Use proper Request/Response types
- Include async/await error handling
- Define middleware types
- Use proper status code types"
```

## Advanced TypeScript Prompting

### Generic Type Patterns

```typescript
"Create a generic repository pattern:
interface Repository<T> {
  findById(id: string): Promise<T | null>;
  create(data: Omit<T, 'id'>): Promise<T>;
  update(id: string, data: Partial<T>): Promise<T>;
  delete(id: string): Promise<void>;
}"
```

### Utility Type Prompts

```typescript
"Create utility types for this interface:
interface User {
  id: string;
  email: string;
  password: string;
  profile: UserProfile;
}

Generate:
- CreateUserRequest (omit id, password)
- UserResponse (omit password)
- UpdateUserRequest (partial fields)"
```

### Discriminated Union Prompts

```typescript
"Create a discriminated union for API responses:
type ApiResponse<T> = 
  | { status: 'success'; data: T }
  | { status: 'error'; error: string }
  | { status: 'loading' };"
```

## Code Organization Patterns

### Module Structure Prompts

```typescript
"Create a TypeScript module with this structure:
- types/ (interface definitions)
- services/ (business logic)
- utils/ (helper functions)
- constants/ (enum definitions)
- index.ts (barrel exports)"
```

### Barrel Export Prompts

```typescript
"Create proper barrel exports for this module:
// Export all types
export type { User, Post, Comment } from './types';

// Export all services
export { UserService, PostService } from './services';

// Re-export with aliases for convenience"
```

## Testing TypeScript Code

### Test Type Patterns

```typescript
"Create Jest tests with TypeScript:
- Use proper mocking types
- Include type-safe test fixtures
- Create typed mock factories
- Use proper assertion types"
```

### Component Testing

```typescript
"Create React Testing Library tests:
- Use proper component props typing
- Include user event types
- Create typed render functions
- Add accessibility test types"
```

## Error Handling Patterns

### Result Type Prompts

```typescript
"Create a Result type for error handling:
type Result<T, E = Error> = 
  | { success: true; data: T }
  | { success: false; error: E };

Use this pattern for async operations."
```

### Exception Handling

```typescript
"Create custom error classes with TypeScript:
class ValidationError extends Error {
  constructor(
    message: string,
    public field: string,
    public value: unknown
  ) {
    super(message);
    this.name = 'ValidationError';
  }
}"
```

## Performance Optimization Prompts

### Type Inference

```typescript
"Optimize this code for better type inference:
- Use const assertions where appropriate
- Leverage type inference for better performance
- Create specific types for better IntelliSense
- Use readonly for immutable data"
```

### Generic Constraints

```typescript
"Create generic functions with proper constraints:
function createRepository<T extends { id: string }>(
  modelName: string
): Repository<T> {
  // Implementation
}"
```

## Integration Patterns

### API Client Prompts

```typescript
"Create a type-safe API client:
- Use proper axios response types
- Include request interceptor types
- Add error handling with typed responses
- Create typed API endpoints"
```

### Database Integration

```typescript
"Create TypeScript database integration:
- Use proper ORM types (Prisma/TypeORM)
- Include migration type safety
- Create typed query builders
- Add transaction type safety"
```

## Common TypeScript Prompting Mistakes

### 1. Ignoring Type Safety

```typescript
// ❌ Bad: "Create a function that returns data"
// ✅ Good: "Create a function that returns Promise<UserResponse>"
```

### 2. Using `any` Type

```typescript
// ❌ Bad: "Use any for flexibility"
// ✅ Good: "Create proper type definitions instead of using any"
```

### 3. Missing Null Checks

```typescript
// ❌ Bad: "Access properties directly"
// ✅ Good: "Include proper null checks with optional chaining"
```

## Refactoring Prompts

### Type Migration

```typescript
"Migrate this JavaScript code to TypeScript:
- Add proper type annotations
- Create interface definitions
- Include generic types where appropriate
- Maintain backward compatibility"
```

### Code Improvement

```typescript
"Improve this TypeScript code:
- Reduce type complexity
- Use utility types effectively
- Improve type inference
- Add better error messages"
```

## Tooling Prompts

### ESLint Configuration

```typescript
"Create ESLint rules for TypeScript:
- Enable @typescript-eslint/recommended
- Add strict type checking rules
- Include import/order rules
- Configure prettier integration"
```

### Build Configuration

```typescript
"Create tsconfig.json for this project:
- Enable strict mode
- Include proper path mapping
- Configure build targets
- Add declaration file generation"
```

## Key Takeaways

1. **Start with types** - Define interfaces before implementation
2. **Be specific** about TypeScript configuration and strictness
3. **Use generics** appropriately for reusable code
4. **Include testing** with proper type safety
5. **Leverage utility types** for better type manipulation

## Resources

- [TypeScript Handbook](https://www.typescriptlang.org/handbook/)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [TypeScript ESLint Rules](https://typescript-eslint.io/rules/)

By following these TypeScript-specific prompting patterns, you'll get more type-safe and maintainable code from AI assistants.