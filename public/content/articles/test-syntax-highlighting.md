---
title: Testing Syntax Highlighting
description: This article demonstrates syntax highlighting for various programming languages
author: Junie
date: 2025-08-07
category: documentation
tags: [testing, code, syntax-highlighting]
difficulty: beginner
estimatedTime: 5 minutes
---

# Testing Syntax Highlighting

This article demonstrates syntax highlighting for various programming languages.

## JavaScript

```javascript
// This is a JavaScript example
function greet(name) {
  console.log(`Hello, ${name}!`);
  return `Hello, ${name}!`;
}

// Using arrow functions
const multiply = (a, b) => a * b;

// Class example
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  
  sayHello() {
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
  }
}

// Async/await example
async function fetchData() {
  try {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}
```

## TypeScript

```typescript
// TypeScript example
interface User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}

type AdminUser = User & {
  permissions: string[];
  role: 'admin' | 'superadmin';
};

function createUser(user: User): User {
  // Implementation
  return user;
}

// Generic function
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// Class with generics
class DataStore<T> {
  private data: T[] = [];
  
  add(item: T): void {
    this.data.push(item);
  }
  
  getItems(): T[] {
    return this.data;
  }
}
```

## Python

```python
# Python example
import os
from typing import List, Dict, Optional

def fibonacci(n: int) -> List[int]:
    """Generate a Fibonacci sequence up to n."""
    result = [0, 1]
    while result[-1] + result[-2] <= n:
        result.append(result[-1] + result[-2])
    return result

# Class example
class Animal:
    def __init__(self, name: str, species: str):
        self.name = name
        self.species = species
        
    def make_sound(self) -> str:
        pass
    
    def __str__(self) -> str:
        return f"{self.name} is a {self.species}"

# Inheritance
class Dog(Animal):
    def __init__(self, name: str, breed: str):
        super().__init__(name, "Dog")
        self.breed = breed
        
    def make_sound(self) -> str:
        return "Woof!"

# Dictionary comprehension
squares = {x: x*x for x in range(10)}
```

## HTML

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Syntax Highlighting Test</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header>
        <h1>Testing Syntax Highlighting</h1>
        <nav>
            <ul>
                <li><a href="#javascript">JavaScript</a></li>
                <li><a href="#typescript">TypeScript</a></li>
                <li><a href="#python">Python</a></li>
            </ul>
        </nav>
    </header>
    
    <main>
        <section id="content">
            <p>This is a test page for syntax highlighting.</p>
        </section>
    </main>
    
    <script src="app.js"></script>
</body>
</html>
```

## CSS

```css
/* CSS example */
:root {
  --primary-color: #00d4ff;
  --secondary-color: #39ff14;
  --text-color: #333;
  --background-color: #f8f9fa;
}

body {
  font-family: 'Arial', sans-serif;
  line-height: 1.6;
  color: var(--text-color);
  background-color: var(--background-color);
  margin: 0;
  padding: 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Media query example */
@media (max-width: 768px) {
  .container {
    padding: 0 10px;
  }
  
  h1 {
    font-size: 24px;
  }
}

/* Animation */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.fade-in {
  animation: fadeIn 0.5s ease-in-out;
}
```

## Bash

```bash
#!/bin/bash
# Bash script example

# Variables
NAME="World"
CURRENT_DATE=$(date +%Y-%m-%d)

# Functions
function greet() {
  local name=$1
  echo "Hello, $name!"
}

# Conditional statements
if [ -f "config.txt" ]; then
  echo "Config file exists"
else
  echo "Creating config file..."
  touch config.txt
fi

# Loops
for i in {1..5}; do
  echo "Iteration $i"
done

# While loop
count=0
while [ $count -lt 3 ]; do
  echo "Count: $count"
  count=$((count + 1))
done

# Command substitution
echo "Current directory: $(pwd)"
echo "Files: $(ls -la | grep '.txt')"

# Exit with success
exit 0
```

## JSON

```json
{
  "name": "syntax-highlighting-test",
  "version": "1.0.0",
  "description": "A test file for syntax highlighting",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "test": "jest"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "next": "^13.4.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "jest": "^29.0.0",
    "eslint": "^8.0.0"
  },
  "author": "Junie",
  "license": "MIT",
  "repository": {
    "type": "git",
    "url": "https://github.com/example/syntax-highlighting-test"
  },
  "keywords": [
    "syntax",
    "highlighting",
    "test"
  ]
}
```

## Conclusion

This article demonstrates syntax highlighting for various programming languages. The code blocks should now be properly highlighted with appropriate colors based on the syntax of each language.