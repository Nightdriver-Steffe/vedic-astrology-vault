---
title: 'Vault Standards: Canonical Style Guide'
domain: 'Vault Governance'
level: 'Master Reference'
status: 'Co-authoring Draft'
date_created: '2025-12-24'
last_updated: '2025-12-24 (updated Conceptual Touchpoints format)'
authors:
  - 'Stephen Cox'
  - 'Claude (AI Assistant)'
purpose: 'Single source of truth for all vault formatting, style, and structure decisions'
---

# Vault Standards: Canonical Style Guide

This document defines the canonical standards for all content in the Jyotiṣa vault. When uncertain about formatting, structure, or style, reference this document.

**Principle**: Consistency enables navigation. Standards serve clarity, not rigidity.

---

## 1. Language Standards

### 1.1 British English

All content uses British English spelling and conventions.

**Common American → British conversions:**

| American | British |
|----------|---------|
| center, centered, centering | centre, centred, centring |
| organize, organized, organizing | organise, organised, organising |
| recognize, recognized | recognise, recognised |
| realize, realized | realise, realised |
| color, colored | colour, coloured |
| behavior, behavioral | behaviour, behavioural |
| honor, honored | honour, honoured |
| favor, favored | favour, favoured |
| analyze, analysis | analyse, analysis |
| catalog | catalogue |
| theater | theatre |
| maneuver | manoeuvre |

**Exceptions:**
- American spelling retained in direct quotations
- American spelling acceptable in technical terms where British variant is uncommon (e.g., 'program' for software)

### 1.2 Quotation Marks

**Body text**: Use single quotes (`'text'`)  
**YAML front matter**: Use double quotes (`"text"`) per YAML specification  
**Nested quotes**: Single outside, double inside: `'He said "hello" to me'`

**Examples:**
```markdown
The text describes 'causal body' as fundamental.
title: "Bhāva 1 - Lagna (लग्न)"
She explained, 'The term "daśā" means period'.
```

### 1.3 Punctuation

**Em-dashes (— or –)**: Do not use. Replace with:
- **Hyphen** for compound terms: `three-body system`
- **Comma** for parenthetical remarks: `The system, which operates continuously, transforms consciousness`
- **Sentence restructure** where needed

**Ellipsis**: Use three dots with spaces: `. . .` (not `...` or `…`)

**Semicolons**: Acceptable for connecting related independent clauses

**Oxford comma**: Required in lists: `red, white, and blue`

---

## 2. Sanskrit Formatting

### 2.1 First Use Pattern

**Format**: `transliteration (देवनागरी)`

**Examples:**
- `daśā (दशा)`
- `prāṇa (प्राण)`
- `kāraṇa śarīra (कारण शरीर)`

**Rules:**
- Transliteration first, Devanagari in parentheses
- No explanatory text in first mention
- Space between terms in compounds

### 2.2 Subsequent Use

**Format**: `*transliteration*` (italicized, no Devanagari)

**Examples:**
- `The *daśā* system divides time...`
- `When *prāṇa* moves through...`
- `The *kāraṇa śarīra* contains...`

**Exception**: In glossary entries or when introducing the term in a new section, may use full format again.

### 2.3 Transliteration Requirements

**Diacritics are mandatory.** Use proper IAST (International Alphabet of Sanskrit Transliteration).

**Critical distinctions:**

| Incorrect | Correct | Meaning |
|-----------|---------|---------|
| dasha | daśā | period |
| prana | prāṇa | vital energy |
| karana | kāraṇa | causal |
| suksma | sūkṣma | subtle |
| sarira | śarīra | body |
| chakra | cakra | wheel/centre |
| Surya | Sūrya | Sun |
| Chandra | Candra | Moon |
| Mangala | Maṅgala | Mars |
| Shani | Śani | Saturn |
| Shukra | Śukra | Venus |
| Rahu | Rāhu | North Node |

### 2.4 Common Sanskrit Terms

**Three Bodies:**
- `sthūla śarīra (स्थूल शरीर)` - gross/physical body
- `sūkṣma śarīra (सूक्ष्म शरीर)` - subtle body
- `kāraṇa śarīra (कारण शरीर)` - causal body

**Cakras (चक्र):**
- `mūlādhāra (मूलाधार)` - root
- `svādhiṣṭhāna (स्वाधिष्ठान)` - sacral
- `maṇipūra (मणिपूर)` - solar plexus
- `anāhata (अनाहत)` - heart
- `viśuddha (विशुद्ध)` - throat
- `ājñā (आज्ञा)` - third eye
- `sahasrāra (सहस्रार)` - crown

**Daśā Terms:**
- `daśā (दशा)` - period
- `mahādaśā (महादशा)` - major period
- `antardaśā (अन्तर्दशा)` - sub-period
- `pratyantardaśā (प्रत्यन्तर्दशा)` - sub-sub-period
- `Viṃśottarī Daśā (विंशोत्तरी दशा)` - 120-year system

**Other Common Terms:**
- `bhāva (भव)` - house
- `graha (ग्रह)` - planet
- `rāśi (राशि)` - sign
- `nakṣatra (नक्षत्र)` - lunar mansion
- `yoga (योग)` - combination
- `upāya (उपाय)` - remedy
- `karma (कर्म)` - action/deed
- `dharma (धर्म)` - duty/righteousness

### 2.5 Planetary Names

**Sanskrit name (Devanagari) first use, then italics:**

| Planet | Sanskrit | Devanagari |
|--------|----------|------------|
| Sun | Sūrya | सूर्य |
| Moon | Candra | चन्द्र |
| Mars | Maṅgala | मङ्गल |
| Mercury | Budha | बुध |
| Jupiter | Guru | गुरु |
| Venus | Śukra | शुक्र |
| Saturn | Śani | शनि |
| Rāhu | Rāhu | राहु |
| Ketu | Ketu | केतु |

**Note**: Candra not Chandra, Maṅgala not Mangala, Śukra not Shukra

---

## 3. Document Structure

### 3.1 YAML Front Matter

**Standard format:**
```yaml
---
title: 'Document Title'
domain: 'Jyotisha Metaphysics' # or 'Vault Governance', etc.
level: 'Advanced' # or 'Beginner', 'Intermediate', 'Reference'
framework:
  - 'three-body-system'
  - 'daśā-system'
tone: 'narrative' # or 'technical', 'reference', 'expository'
language:
  primary: 'British English'
  sanskrit_format: 'inline (Devanagari + IAST on first use)'
status: 'Draft' # or 'Active', 'Final', 'Archive'
tags:
  - 'relevant-tag'
date_created: 'YYYY-MM-DD'
last_updated: 'YYYY-MM-DD'
---
```

**Rules:**
- Double quotes for title and string values containing special characters
- Single quotes acceptable for simple strings
- Use hyphens in lists under `framework` and `tags`
- Date format: ISO 8601 (YYYY-MM-DD)

### 3.2 Heading Hierarchy

**Use ATX-style headings:**
- `#` for top-level sections
- `##` for subsections
- `###` for sub-subsections (use sparingly)

**Rules:**
- No heading should skip a level (`#` → `###` is incorrect)
- Headings should be descriptive, not generic ('Core Function' not 'Section 2')
- Avoid deep nesting (rarely go beyond `###`)

**Example structure:**
```markdown
# 1. Identity of the Bhāva

## Core Function

### Sthūla Śarīra Correspondence

# 2. Graha Dynamics
```

### 3.3 Crosslink Placement

**For long-form narrative documents:**

**'Conceptual Touchpoints' section at top (pipe-separated inline format):**
```markdown
# Introduction

**Conceptual Touchpoints**  
[[Sūrya Mahādaśā (सूर्य महादशा)]] | [[kāraṇa śarīra (कारण शरीर)]] | [[sūkṣma śarīra (सूक्ष्म शरीर)]] | [[sthūla śarīra (स्थूल शरीर)]] | [[prāṇa (प्राण)]] | [[daśā (दशा)]] | [[mahādaśā (महादशा)]]

Body text begins here...
```

**Format rules:**
- Use pipe (`|`) as separator between terms
- Keep on 1-2 lines maximum (wrap if needed)
- Maintains clickable links whilst minimising vertical space
- Much cleaner than multi-line lists

**In body text**: Use italics instead of wikilinks
- Not: `The [[daśā (दशा)]] system...`
- But: `The *daśā* system...`

**Exceptions:**
- Glossary entries may use wikilinks for related terms at bottom
- Index files contain only wikilinks
- Navigation files use wikilinks throughout

### 3.4 Content Flow

**Standard sections for descriptive/explanatory content:**
1. Introduction/Overview
2. Core concepts
3. Detailed explanation
4. Practical application (if relevant)
5. Related concepts/Conceptual Touchpoints

**Avoid:**
- Excessive bullet points in explanatory text (use prose)
- Generic section names ('Background', 'Overview')
- Heavy formatting (bold, italics) outside Sanskrit terms

---

## 4. File Naming Conventions

### 4.1 General Rules

**Format**: `Title With Spaces (देवनागरी if Sanskrit).md`

**Examples:**
- `Time-Lords - Comprehensive Doctrine.md`
- `Bhāva 1 - Lagna (लग्न).md`
- `daśā (दशा).md` (glossary entry)

**Rules:**
- Use spaces, not underscores or hyphens (except where hyphen is part of term)
- Capitalize major words in titles
- Include Devanagari for Sanskrit terms
- Use `.md` extension for all markdown files

### 4.2 Glossary Entry Names

**Format**: `term (देवनागरी).md`

**Examples:**
- `daśā (दशा).md`
- `kāraṇa śarīra (कारण शरीर).md`
- `Sūrya (सूर्य).md`

**Rules:**
- Lowercase for common terms (daśā, prāṇa)
- Capitalize proper nouns (Sūrya, Maṅgala)
- Always include Devanagari

### 4.3 Index/Navigation Files

**Format**: `Descriptive Title.md` or `Number - Descriptive Title.md`

**Examples:**
- `41_VIMSHOTTARI_DASHA Navigation.md`
- `E3 - House Structure and Divisional Analysis.md`
- `Graha Principles Quick Reference.md`

---

## 5. Common Style Patterns

### 5.1 Lists

**Use prose for explanatory content:**
```markdown
The three bodies are the sthūla śarīra (physical), the sūkṣma śarīra (subtle), 
and the kāraṇa śarīra (causal). Each operates at a different frequency...
```

**Use lists for:**
- Steps in a process
- Multiple discrete items
- Navigation/index entries
- Tables of contents

**List formatting:**
- Unordered lists: `- Item` (not `* Item` or `+ Item`)
- Ordered lists: `1. Item` (markdown auto-numbers)
- Nested lists: Indent by 2 spaces

### 5.2 Tables

**Use for:**
- Comparisons
- Quick reference data
- Structured information

**Format:**
```markdown
| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Data 1   | Data 2   | Data 3   |
```

**Rules:**
- Align pipes vertically for readability
- Use header row
- Keep tables simple (avoid excessive columns)

### 5.3 Emphasis

**Italic (`*text*`)**: 
- Sanskrit terms after first use
- Gentle emphasis
- Technical terms on first mention

**Bold (`**text**`)**: 
- Strong emphasis (use sparingly)
- Section keywords (use very sparingly)

**Avoid:**
- Excessive bolding
- Bold for entire sentences
- Mixing bold and italic for emphasis

---

## 6. Standardization Workflow

### 6.1 Order of Operations

When standardizing existing content:

1. **Fix YAML** front matter
2. **Fix transliteration** (daśā, prāṇa, etc.)
3. **Fix quotes** (double → single in body)
4. **Fix em-dashes** (— → hyphen or comma)
5. **Fix British spelling**
6. **Fix crosslinks** (move to Conceptual Touchpoints, italicize in body)
7. **Fix heading hierarchy**
8. **Review content flow**

### 6.2 Git Workflow

**Commit after each major phase:**

```bash
git add [specific folder or file]
git commit -m "Descriptive message about what was standardized"
git push
```

**Example messages:**
- `"Standardize Sanskrit transliteration in 10_SANSKRIT_GLOSSARY"`
- `"Apply OUP style guide to Bhāva files PART 1 sections"`
- `"Fix crosslinks and quotes in Daśā companion files"`

### 6.3 Testing Changes

Before committing:
1. Check at least 2-3 files manually
2. Verify links aren't broken
3. Ensure YAML front matter validates
4. Test file rendering in Obsidian

---

## 7. Special Cases and Exceptions

### 7.1 When to Break Rules

Rules serve clarity. Break them when:
- A direct quote requires different formatting
- Technical accuracy requires exception
- Obsidian-specific syntax requires it (e.g., callouts, dataview)

**Document exceptions** in comments if needed:
```markdown
<!-- Using American spelling here because it's a direct quote -->
```

### 7.2 Handling Legacy Content

Content from before this standard:
- Mark as `status: Draft` or `status: Legacy` in YAML
- Add to standardization queue
- Don't let perfect be enemy of good (partial standardization acceptable)

### 7.3 Chart-Specific Content

Personal chart analysis may:
- Use less formal tone
- Include personal references
- Have different structure

**Still apply:**
- Sanskrit formatting rules
- British English
- Quote conventions
- Transliteration standards

---

## 8. Quick Reference Checklists

### 8.1 Pre-Commit Checklist

Before committing new/edited content:

- [ ] YAML front matter complete and properly formatted
- [ ] Sanskrit terms: first use has Devanagari, subsequent italicized
- [ ] All transliteration uses proper diacritics
- [ ] Double quotes → single quotes (except YAML)
- [ ] Em-dashes → hyphens or commas
- [ ] British spelling throughout
- [ ] Crosslinks in Conceptual Touchpoints section (if long-form)
- [ ] Body text crosslinks converted to italics (if long-form)
- [ ] Heading hierarchy logical
- [ ] File named according to conventions

### 8.2 Glossary Entry Checklist

For Sanskrit/English glossary entries:

- [ ] Filename: `term (देवनागरी).md`
- [ ] YAML contains transliteration and Devanagari
- [ ] Definition is clear and concise
- [ ] Related terms at bottom (as Conceptual Touchpoints)
- [ ] Example sentence provided (if appropriate)
- [ ] No excessive crosslinks in definition body

### 8.3 Encyclopaedia Entry Checklist

For comprehensive reference documents:

- [ ] Conceptual Touchpoints at top
- [ ] Structured with clear sections
- [ ] Sanskrit formatting consistent
- [ ] Citations provided (if drawing from sources)
- [ ] Practical application section (if relevant)
- [ ] Related concepts linked at bottom

---

## 9. Tools and Automation

### 9.1 Available Scripts

**Location**: `/Users/stephencox/Obsidian/`

- `fix_dasha_folder.py` - Comprehensive daśā folder fixes
- `fix_e_series_formatting.py` - E-series index formatting
- `fix_gemini_glossary_complete.py` - Glossary British English fixes

### 9.2 Future Automation Needs

**Potential scripts to create:**
- Bulk transliteration fixer
- YAML validator
- Crosslink reorganizer
- British spelling checker

---

## 10. Maintenance

### 10.1 Updating This Document

This document evolves. When updating:

1. Note date in YAML `last_updated`
2. Add brief change note at top if major revision
3. Commit with message: `"Update Vault Standards: [description]"`

### 10.2 Enforcing Standards

**This is a reference, not a police document.**

Standards exist to:
- Reduce decision fatigue
- Enable consistency
- Support navigation
- Preserve clarity

If a standard doesn't serve these goals, question it.

---

## Version History

**v1.0 - 2025-12-24**: Initial creation (co-authored: Stephen Cox, Claude)

---

**Conceptual Touchpoints**  
This document references but does not link to all vault content. It serves as the meta-reference for how all other content should be formatted.
