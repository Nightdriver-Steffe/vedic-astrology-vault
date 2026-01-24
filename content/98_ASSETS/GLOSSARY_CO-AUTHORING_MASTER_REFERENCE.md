---
title: 'Glossary Co-Authoring Rules & Reference - Master Briefing'
purpose: 'Complete reference for maintaining glossary standards across sessions'
status: 'Active'
date_created: '2025-12-25'
last_updated: '2025-12-25'
---

# Glossary Co-Authoring Rules & Reference

This document contains all rules, patterns, and reference data needed to continue co-authoring Sanskrit glossary entries with precision and consistency. Use this to brief new Claude instances.

---

## Core Principles

1. **Manual co-authoring** - No automated scripts for content
2. **Precision over speed** - Every entry requires human judgment
3. **Trust through review** - Stephen reviews everything
4. **Incremental building** - Work on small batches, building reference list
5. **Pattern learning** - Claude learns from corrected examples

---

## Template Files (Perfect Examples)

These files in the A folder represent the correct format:
- `ābhāsa (आभास).md`
- `abhāva (अभाव).md`
- `abhiniveśa (अभिनिवेश).md`
- `adhika māsa (अधिक मास).md`

Study these before working on new entries.

---

## Mandatory Formatting Rules

### 1. YAML Front Matter
```yaml
---
title: 'Term (देवनागरी, transliteration)'
sanskrit_name: 'देवनागरी'
transliteration: 'transliteration'
term_type: 'Concept' # or Principle, System, etc.
domain: 'Jyotisha Metaphysics' # or Yoga, Vedanta, etc.
level: 'Advanced' # or Intermediate, Foundational
tags:
status: 'Active'
---
```

### 2. Definition Section
- First mention: `*Term* (देवनागरी)` - italics + Devanagari
- Other Sanskrit terms on first use: `*term* (देवनागरी)`
- Format: `**Definition**` heading followed by content

### 3. Notes Section
- Main term on first use: `*Term*` - italics only (no Devanagari)
- All other Sanskrit terms on first use: `*term* (देवनागरी)`
- Subsequent uses of any term: `*term*` - italics only
- British English throughout
- Single quotes (not double)
- No em-dashes (use hyphens or commas)

### 4. Related Terms Section
**CRITICAL RULES:**
- Format: `**Related Terms**` heading
- Each term on own line
- Wikilink format: `[[term (देवनागरी)]] short explanation`
- Bold format: `**term** (देवनागरी) short explanation` - ONLY if term has no glossary entry
- Short explanation: max 6 words
- Use standard explanations from RELATED_TERMS_REFERENCE.md


---

## The Golden Rule: First Use Pattern

**Every Sanskrit term must have Devanagari on first use in each section**

Examples:
- Definition: `*Cāndramāna* (चान्द्रमान) means...`
- Notes: `The *cāndramāna* system...` then later `In the *cāndramāna* system...`
- If mentioning *Sūrya* for first time: `*Sūrya* (सूर्य)`
- If mentioning Patañjali: `*Patañjali* (पतञ्जलि)`

**Every term used in text must appear in Related Terms**

---

## Wikilink vs Bold Decision

**Wikilink `[[term (देवनागरी)]]`:**
- Term HAS its own comprehensive glossary entry
- Example: `[[māsa (मास)]]` - māsa.md exists

**Bold `**term** (देवनागरी)`:**
- Term does NOT have glossary entry (reference only)
- Example: `**Caitra** (चैत्र)` - month name, no entry needed

**Test:** If unsure, check if the file exists in glossary folders.

---

## British English Requirements

| American | British |
|----------|---------|
| organize, organized | organise, organised |
| recognize, recognized | recognise, recognised |
| realize, realized | realise, realised |
| center, centered | centre, centred |
| color | colour |
| behavior | behaviour |
| analyze | analyse |

---

## Punctuation Rules

- **Quotes:** Single quotes in body text: `'text'`
- **YAML:** Double quotes: `"text"`
- **Em-dashes:** NEVER use — or –
  - Use hyphen for compounds: `three-body system`
  - Use comma for parenthetical: `text, which explains this, continues`
- **Oxford comma:** Required: `red, white, and blue`

---

## Transliteration (IAST) Critical Distinctions

| Incorrect | Correct |
|-----------|---------|
| dasha | daśā |
| prana | prāṇa |
| karana | kāraṇa |
| suksma | sūkṣma |
| sarira | śarīra |
| chakra | cakra |
| Surya | Sūrya |
| Chandra | Candra |
| Shani | Śani |
| Shukra | Śukra |

**Diacritics are mandatory - no exceptions**

---

## Common Mistakes to Avoid

1. **Forgetting Devanagari on first use** - Most common error
2. **Using wikilinks for non-existent entries** - Check file exists first
3. **Forgetting to add terms to Related Terms** - Every term used must be listed
4. **Double quotes in body text** - Should be single quotes
5. **Em-dashes** - Never use them
6. **Missing short explanations** - Every Related Term needs one
7. **Inconsistent short explanations** - Always use standard list from RELATED_TERMS_REFERENCE.md

---

## Workflow for New Entries

1. **Read template files** - Review ābhāsa, abhāva before starting
2. **Check existing entries** - See if term already has comprehensive entry
3. **Draft Definition** - First mention with `*Term* (देवनागरी)`
4. **Draft Notes** - Add all Sanskrit terms with Devanagari on first use
5. **Create Related Terms list** - Include ALL terms mentioned
6. **Add short explanations** - Use standard list or create new ones
7. **Review for:**
   - Missing Devanagari
   - British English
   - Single quotes
   - No em-dashes
   - Wikilinks vs bold
8. **Update RELATED_TERMS_REFERENCE.md** if new standard explanations created

---

## When Creating New Comprehensive Entries

Ask: Does this term warrant its own entry?

**Yes if:**
- Fundamental concept (māsa, cāndramāna)
- System or framework (sauramāna, daśā)
- Referenced across multiple entries
- Needs explanation beyond 6 words

**No if:**
- Simple descriptive term
- List element (month names)
- Self-explanatory compound
- Used once only

---

## Files Completed to Standard

### A Folder
- ābhāsa (आभास).md ✓
- abhāva (अभाव).md ✓
- abhiniveśa (अभिनिवेश).md ✓
- adhika māsa (अधिक मास).md ✓

### C Folder
- cāndramāna (चान्द्रमान).md ✓

### D Folder  
- daiva (दैव).md ✓

### M Folder
- māsa (मास).md ✓

### S Folder
- sauramāna (सौरमान).md ✓

---

## Stephen's Working Preferences

- **Approach:** Manual co-authoring, slow and precise
- **Trust requirement:** Must be able to trust the work completely
- **Review process:** Stephen reviews everything, catches errors
- **Learning mode:** Claude learns from corrections
- **Batch size:** Small batches, build reference list incrementally
- **Quality over speed:** Precision is paramount

---

## Next Steps When Resuming

1. Read this entire document
2. Review the template files listed above
3. Check RELATED_TERMS_REFERENCE.md for current standard explanations
4. Ask Stephen which files to work on next
5. Work on one file at a time
6. Present draft for review before moving to next
7. Learn from corrections and update documents if needed

---

## Reference Files Location

Both files are in: `/Users/stephencox/Obsidian/03_JYOTISHA_LIBRARY/00_INDEX_AND_GLOSSARY/10_SANSKRIT_GLOSSARY/`

1. **GLOSSARY_CO-AUTHORING_MASTER_REFERENCE.md** (this file) - All rules and guidance
2. **RELATED_TERMS_REFERENCE.md** - Standard short explanations table

---

## Change Log

**2025-12-25**: Initial creation based on first co-authoring session
- Established core rules from ābhāsa, abhāva template
- Created standard explanations list (49 terms)
- Documented workflow and common mistakes
- Completed 8 glossary entries to standard
