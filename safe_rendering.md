# Showing user text safely

## The problem
Using innerHTML with user input parses that input as HTML and can create cross-site scripting vulnerabilities.

## The fix
Build elements and assign user-provided values with textContent:

```js
const item = document.createElement("li");
item.textContent = userText;
list.append(item);
```

## Attributes and links
- Only set image src after checking that the address starts with https://.
- Set img alt text as a string.
- Do not use innerHTML for profile text.

## Test it
Type these into the bio. The card must show them exactly as typed:
`<b>hi</b>`, `<h1>Big</h1>`, `Tom & Jerry <3`.
