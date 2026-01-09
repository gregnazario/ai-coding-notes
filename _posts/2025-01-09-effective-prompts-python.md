---
layout: single
title: "Effective Prompts for Python Codebases"
date: 2025-01-09
tags: [python, prompting, ai]
categories: [tips]
---

## Introduction

Working with AI coding assistants on Python projects requires understanding how to craft effective prompts that leverage Python's conventions and ecosystem. This guide covers proven patterns for getting the best results from AI tools when working with Python codebases.

## Understanding Python Context

Python projects have specific characteristics that AI assistants need to understand:

- **Package management** (pip, conda, poetry)
- **Virtual environments** 
- **Type hints** and static analysis
- **Testing frameworks** (pytest, unittest)
- **Documentation standards** (docstrings)

## Prompt Patterns for Python

### 1. Environment-Aware Prompts

Always specify your Python environment and dependencies:

```python
# Instead of: "Create a function to process data"
# Use: "Create a function using pandas and numpy to process CSV data. 
# Assume Python 3.9+ with type hints enabled."
```

### 2. Convention-Focused Prompts

Reference Python conventions explicitly:

```python
# Good prompt example
"Create a Python class following PEP 8 style guidelines:
- Use snake_case for methods and variables
- Include type hints for all parameters and return values
- Add comprehensive docstrings in Google format
- Use dataclasses if appropriate"
```

### 3. Testing-Inclusive Prompts

Request tests along with implementation:

```python
"Implement a user authentication module with:
- Password hashing using bcrypt
- JWT token generation
- Include pytest unit tests with >90% coverage
- Add error handling for edge cases"
```

## Codebase-Specific Patterns

### Django Projects

```python
"Django prompt pattern:
- Create a custom user model extending AbstractUser
- Include proper model validation
- Add Django REST Framework serializers
- Include admin.py configuration
- Follow Django naming conventions"
```

### Data Science Projects

```python
"Data science prompt pattern:
- Use pandas for data manipulation
- Include matplotlib/seaborn visualizations
- Add Jupyter notebook examples
- Follow scikit-learn patterns for ML models
- Include proper data validation"
```

### FastAPI Projects

```python
"FastAPI prompt pattern:
- Use Pydantic models for data validation
- Include proper HTTP status codes
- Add async/await patterns where appropriate
- Include OpenAPI documentation
- Follow dependency injection patterns"
```

## Advanced Prompting Techniques

### 1. Context Setting

Provide relevant context about your codebase structure:

```python
"Context: I'm working on a Flask application with these existing models:
- User (id, email, password_hash)
- Post (id, user_id, content, created_at)

Please create a comment system that integrates with this existing structure."
```

### 2. Style Consistency

Reference existing code patterns:

```python
"Follow the existing error handling pattern in this codebase:
- Use custom exception classes
- Return consistent error responses
- Log errors with appropriate levels
- Include user-friendly error messages"
```

### 3. Performance Considerations

Specify performance requirements:

```python
"Create a database query function that:
- Uses SQLAlchemy ORM efficiently
- Implements proper indexing
- Includes query optimization
- Handles large datasets (>100k rows)
- Includes pagination support"
```

## Common Python Prompting Mistakes

### 1. Ignoring Type Hints

```python
# ❌ Bad: "Create a function to process data"
# ✅ Good: "Create a function with type hints: def process_data(df: pd.DataFrame) -> pd.DataFrame"
```

### 2. Not Specifying Python Version

```python
# ❌ Bad: "Use modern Python features"
# ✅ Good: "Use Python 3.9+ features including type hints and walrus operator"
```

### 3. Forgetting Error Handling

```python
# ❌ Bad: "Create a file reader"
# ✅ Good: "Create a file reader with proper exception handling for FileNotFoundError and PermissionError"
```

## Testing Prompts

### Unit Test Generation

```python
"Generate pytest tests for this function:
- Include edge cases (empty input, None values)
- Test both success and failure scenarios
- Use parametrized tests for multiple inputs
- Include fixtures for test data setup"
```

### Integration Test Prompts

```python
"Create integration tests for this API endpoint:
- Test authentication flows
- Include database transaction testing
- Test error responses
- Mock external dependencies"
```

## Code Review Prompts

When asking for code reviews, be specific:

```python
"Review this Python code for:
- PEP 8 compliance
- Type hint coverage
- Performance bottlenecks
- Security vulnerabilities
- Test coverage gaps"
```

## Refactoring Prompts

Structure refactoring requests clearly:

```python
"Refactor this code to:
- Improve readability with descriptive variable names
- Reduce complexity by extracting functions
- Add proper error handling
- Include type hints
- Maintain backward compatibility"
```

## Key Takeaways

1. **Be specific** about Python version, frameworks, and libraries
2. **Include context** about your existing codebase structure
3. **Request tests** alongside implementation
4. **Reference conventions** (PEP 8, type hints, docstrings)
5. **Specify requirements** for performance, security, and maintainability

## Resources

- [PEP 8 Style Guide](https://peps.python.org/pep-0008/)
- [Type Hints Documentation](https://docs.python.org/3/library/typing.html)
- [Pytest Documentation](https://docs.pytest.org/)
- [Python Prompting Guide](https://docs.python.org/3/)

By following these patterns, you'll get more accurate and useful responses from AI coding assistants when working with Python codebases.