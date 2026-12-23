---
title: Code blocks
description: Show code with colors, a file name and a copy button.
weight: 2
---

Name the language after the opening backticks to color the code.

```js
export async function getUser(id) {
  // Ask the API for one user
  const response = await fetch(`/api/users/${id}`);
  if (!response.ok) throw new Error('User not found');
  return response.json();
}
```

## Add a file name

````md
```yaml {title="config.yaml"}
retries: 3
```
````

```yaml {title="config.yaml"}
retries: 3
```

## Highlight lines

Add `hl_lines` with the lines to mark, and `lineNos=inline` for line numbers.

```python {title="greet.py" hl_lines=[2] lineNos=inline}
def greet(name: str) -> str:
    return f"Hello, {name}!"

print(greet("Ada"))
```

## Show a change

```diff
- timeout = 10
+ timeout = 30
```
