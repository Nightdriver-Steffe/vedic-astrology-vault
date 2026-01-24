## Reference-grade (stable, no action required)

```dataview
TABLE maturity
FROM ""
WHERE maturity = "reference"
SORT file.name ASC
```

## Provisional (structurally sound, revisitable)

```dataview
TABLE maturity
FROM ""
WHERE maturity = "provisional"
SORT file.name ASC
```

## Learning (active understanding in progress)

```dataview
TABLE maturity
FROM ""
WHERE maturity = "learning"
AND !contains(file.name, "— A.")
AND !contains(file.name, "— B.")
SORT file.name ASC
```