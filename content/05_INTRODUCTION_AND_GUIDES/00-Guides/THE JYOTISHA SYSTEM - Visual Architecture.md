# The Jyotisha System — Visual Architecture

**A complete visual map of the canonical Vedic astrology system**

---

## How To Use This Diagram

**This document contains Mermaid diagrams that render automatically in Obsidian.**

**Each diagram shows a different aspect of the system:**
1. Complete hierarchy (all layers)
2. Dual-coordinate system (Rāśi + Bhava)
3. Timing system (Daśās)
4. Lordship network
5. Synthesis process

**Simply view this file in Reading mode to see the diagrams.**

---

## Diagram 1: Complete System Hierarchy

**All 10 layers from birth moment to final synthesis:**

```mermaid
graph TD
    A[BIRTH MOMENT<br/>Date + Time + Location + Ayanamsa] --> B[COORDINATE SYSTEMS]
    
    B --> C[RĀŚI SYSTEM<br/>Signs - QUALITY]
    B --> D[BHAVA SYSTEM<br/>Houses - DOMAIN]
    
    C --> E[12 Rāśis<br/>Meṣa to Mīna]
    C --> F[Sign Lordships<br/>Natural Rulers]
    C --> G[Dignities<br/>Exaltation/Debilitation]
    
    D --> H[12 Bhavas<br/>1st to 12th]
    D --> I[House Lordships<br/>Functional Rulers]
    D --> J[Life Domains<br/>Specific Areas]
    
    E --> K[SUB-LAYERS]
    F --> K
    G --> K
    H --> K
    I --> K
    J --> K
    
    K --> L[Nakṣatras<br/>27 Lunar Mansions]
    K --> M[Tattvas<br/>6 Elements]
    K --> N[Guṇas<br/>3 Modes]
    
    L --> O[RELATIONSHIPS]
    M --> O
    N --> O
    
    O --> P[Natural Friendships<br/>Fixed]
    O --> Q[Lordship Connections<br/>Who Rules What]
    O --> R[Aspects - Dṛṣṭi<br/>Planetary Gazes]
    
    P --> S[STRENGTH FACTORS]
    Q --> S
    R --> S
    
    S --> T[Rāśi Dignity<br/>Own/Exalt/Debilitated]
    S --> U[Dig-Bala<br/>Directional Strength]
    S --> V[Combustion/Retrograde<br/>Special Conditions]
    
    T --> W[PATTERNS]
    U --> W
    V --> W
    
    W --> X[Yogas<br/>Combinations]
    W --> Y[Conjunctions<br/>Planets Together]
    W --> Z[Exchanges<br/>Parivartana]
    
    X --> AA[SIGNIFICATORS]
    Y --> AA
    Z --> AA
    
    AA --> AB[Natural Karakas<br/>Fixed Meanings]
    AA --> AC[Chara Karakas<br/>Variable by Degree]
    
    AB --> AD[TIMING SYSTEMS]
    AC --> AD
    
    AD --> AE[Vimśottarī Daśā<br/>Nested Periods]
    AD --> AF[Other Daśā Systems<br/>Alternative Timing]
    
    AE --> AG[Mahādaśā<br/>6-20 years]
    AG --> AH[Antaradaśā<br/>Months to years]
    AH --> AI[Pratyantardaśā<br/>Weeks to months]
    AI --> AJ[Sookṣma<br/>Days to weeks]
    
    AJ --> AK[DIVISIONAL CHARTS]
    AF --> AK
    
    AK --> AL[D-1 Rāśi<br/>Main Chart]
    AK --> AM[D-9 Navāṁśa<br/>Marriage/Dharma]
    AK --> AN[D-10 Daśāṁśa<br/>Career]
    AK --> AO[Other Vargas<br/>Specific Areas]
    
    AL --> AP[SYNTHESIS]
    AM --> AP
    AN --> AP
    AO --> AP
    
    AP --> AQ[COMPLETE READING<br/>All Layers Integrated]
    
    style A fill:#FFE8ED,stroke:#B8415E,stroke-width:3px
    style B fill:#F8F4EC,stroke:#6B5D3F,stroke-width:2px
    style C fill:#EACEC6,stroke:#8B5A4A,stroke-width:2px
    style D fill:#EACEC6,stroke:#8B5A4A,stroke-width:2px
    style K fill:#DADBC7,stroke:#5B6147,stroke-width:2px
    style O fill:#F8F4EC,stroke:#6B5D3F,stroke-width:2px
    style S fill:#EACEC6,stroke:#8B5A4A,stroke-width:2px
    style W fill:#DADBC7,stroke:#5B6147,stroke-width:2px
    style AA fill:#F8F4EC,stroke:#6B5D3F,stroke-width:2px
    style AD fill:#FFE8ED,stroke:#B8415E,stroke-width:2px
    style AK fill:#DADBC7,stroke:#5B6147,stroke-width:2px
    style AP fill:#FFE8ED,stroke:#B8415E,stroke-width:3px
    style AQ fill:#9D2B22,stroke:#9D2B22,stroke-width:4px,color:#fff
```

---

## Diagram 2: Dual-Coordinate System (The Core Principle)

**How Rāśi and Bhava work together as parallel measurements:**

```mermaid
graph LR
    A[PLANET] --> B{Dual Coordinates}
    
    B --> C[RĀŚI<br/>Zodiacal Sign<br/>QUALITY]
    B --> D[BHAVA<br/>House Position<br/>DOMAIN]
    
    C --> E[Which Sign?<br/>Meṣa to Mīna]
    C --> F[Sign Ruler?<br/>Natural Lord]
    C --> G[Dignity?<br/>Strength Level]
    C --> H[Nakṣatra?<br/>Subdivision]
    
    D --> I[Which House?<br/>1st to 12th]
    D --> J[Life Domain?<br/>Specific Area]
    D --> K[House Ruler?<br/>Functional Lord]
    D --> L[Angular Position?<br/>From Lagna]
    
    E --> M[NOTATION:<br/>Planet in Rāśi → Bhava]
    F --> M
    G --> M
    H --> M
    I --> M
    J --> M
    K --> M
    L --> M
    
    M --> N[Example:<br/>Mercury in Scorpio → 3rd Bhava]
    
    N --> O[QUALITY:<br/>Mercury in Scorpio<br/>Neutral sign<br/>Deep communication]
    
    N --> P[DOMAIN:<br/>Mercury in 3rd Bhava<br/>Skills/Communication<br/>Expression area]
    
    O --> Q[SYNTHESIS:<br/>Intelligent communication<br/>Scorpio depth + 3rd house skill<br/>Both coordinates matter equally]
    P --> Q
    
    style A fill:#9D2B22,stroke:#9D2B22,stroke-width:3px,color:#fff
    style B fill:#FFE8ED,stroke:#B8415E,stroke-width:2px
    style C fill:#EACEC6,stroke:#8B5A4A,stroke-width:2px
    style D fill:#DADBC7,stroke:#5B6147,stroke-width:2px
    style M fill:#F8F4EC,stroke:#6B5D3F,stroke-width:3px
    style N fill:#FFE8ED,stroke:#B8415E,stroke-width:2px
    style Q fill:#9D2B22,stroke:#9D2B22,stroke-width:3px,color:#fff
```

---

## Diagram 3: The 12 Rāśis (Signs - Quality System)

**Zodiacal signs showing natural lordships:**

```mermaid
graph TD
    A[12 RĀŚIS - SIGN SYSTEM] --> B[Fire Signs<br/>Agni Tattva]
    A --> C[Earth Signs<br/>Pṛthvī Tattva]
    A --> D[Air Signs<br/>Vāyu Tattva]
    A --> E[Water Signs<br/>Jala Tattva]
    
    B --> B1[Meṣa - Aries<br/>Mars-ruled<br/>Cardinal/Movable]
    B --> B2[Siṃha - Leo<br/>Sun-ruled<br/>Fixed]
    B --> B3[Dhanuṣ - Sagittarius<br/>Jupiter-ruled<br/>Mutable/Dual]
    
    C --> C1[Vṛṣabha - Taurus<br/>Venus-ruled<br/>Fixed]
    C --> C2[Kanyā - Virgo<br/>Mercury-ruled<br/>Mutable/Dual]
    C --> C3[Makara - Capricorn<br/>Saturn-ruled<br/>Cardinal/Movable]
    
    D --> D1[Mithuna - Gemini<br/>Mercury-ruled<br/>Mutable/Dual]
    D --> D2[Tulā - Libra<br/>Venus-ruled<br/>Cardinal/Movable]
    D --> D3[Kumbha - Aquarius<br/>Saturn-ruled<br/>Fixed]
    
    E --> E1[Karkaṭa - Cancer<br/>Moon-ruled<br/>Cardinal/Movable]
    E --> E2[Vṛścika - Scorpio<br/>Mars-ruled<br/>Fixed]
    E --> E3[Mīna - Pisces<br/>Jupiter-ruled<br/>Mutable/Dual]
    
    style A fill:#9D2B22,stroke:#9D2B22,stroke-width:3px,color:#fff
    style B fill:#FFE8ED,stroke:#B8415E
    style C fill:#F8F4EC,stroke:#6B5D3F
    style D fill:#DADBC7,stroke:#5B6147
    style E fill:#EACEC6,stroke:#8B5A4A
```

---

## Diagram 4: The 12 Bhavas (Houses - Domain System)

**Life domains and their significations:**

```mermaid
graph TD
    A[12 BHAVAS - HOUSE SYSTEM] --> B[Angular Houses<br/>Kendra<br/>1, 4, 7, 10]
    A --> C[Trine Houses<br/>Trikona<br/>1, 5, 9]
    A --> D[Upachaya Houses<br/>Growth<br/>3, 6, 10, 11]
    A --> E[Dusthana Houses<br/>Difficult<br/>6, 8, 12]
    
    B --> B1[1st - Lagna<br/>Self, Body, Personality]
    B --> B2[4th - Sukha<br/>Home, Mother, Happiness]
    B --> B3[7th - Kalatra<br/>Marriage, Partnerships]
    B --> B4[10th - Karma<br/>Career, Status, Duty]
    
    C --> C1[1st - Lagna<br/>Self & Dharma]
    C --> C2[5th - Putra<br/>Children, Creativity, Intellect]
    C --> C3[9th - Dharma<br/>Fortune, Father, Higher Learning]
    
    D --> D1[3rd - Sahaja<br/>Siblings, Skills, Communication]
    D --> D2[6th - Ripu<br/>Service, Enemies, Health]
    D --> D3[10th - Karma<br/>Career, Action]
    D --> D4[11th - Labha<br/>Gains, Friends, Aspirations]
    
    E --> E1[6th - Ripu<br/>Obstacles, Disease]
    E --> E2[8th - Randhra<br/>Death, Transformation, Occult]
    E --> E3[12th - Vyaya<br/>Loss, Expenses, Liberation]
    
    style A fill:#9D2B22,stroke:#9D2B22,stroke-width:3px,color:#fff
    style B fill:#FFE8ED,stroke:#B8415E
    style C fill:#F8F4EC,stroke:#6B5D3F
    style D fill:#DADBC7,stroke:#5B6147
    style E fill:#EACEC6,stroke:#8B5A4A
```

---

## Diagram 5: Vimśottarī Daśā System (Timing)

**Nested planetary periods showing when chart activates:**

```mermaid
graph TD
    A[VIMŚOTTARĪ DAŚĀ<br/>120-Year Cycle] --> B[Starting Point<br/>Birth Nakṣatra]
    
    B --> C[9 Planetary Periods<br/>In Fixed Sequence]
    
    C --> D[Ketu - 7 years]
    C --> E[Venus - 20 years]
    C --> F[Sun - 6 years]
    C --> G[Moon - 10 years]
    C --> H[Mars - 7 years]
    C --> I[Rahu - 18 years]
    C --> J[Jupiter - 16 years]
    C --> K[Saturn - 19 years]
    C --> L[Mercury - 17 years]
    
    I --> M[Example: Rahu Mahādaśā<br/>18-year major period]
    
    M --> N[Rahu-Rahu<br/>2.7 years]
    M --> O[Rahu-Jupiter<br/>2.4 years]
    M --> P[Rahu-Saturn<br/>2.9 years]
    M --> Q[Rahu-Mercury<br/>2.6 years]
    M --> R[And 5 more Antaradaśās...]
    
    Q --> S[Rahu-Mercury Antaradaśā<br/>2.6-year sub-period]
    
    S --> T[Rahu-Mercury-Mercury<br/>4.6 months]
    S --> U[Rahu-Mercury-Ketu<br/>4.0 months]
    S --> V[Rahu-Mercury-Venus<br/>10.0 months]
    S --> W[Rahu-Mercury-Sun<br/>2.9 months]
    S --> X[Rahu-Mercury-Moon<br/>5.0 months]
    S --> Y[Rahu-Mercury-Mars<br/>4.2 months]
    S --> Z[Rahu-Mercury-Rahu<br/>8.1 months]
    S --> AA[Rahu-Mercury-Jupiter<br/>7.9 months]
    S --> AB[Rahu-Mercury-Saturn<br/>9.5 months]
    
    Y --> AC[Rahu-Mercury-Mars Pratyantardaśā<br/>4.2-month period]
    
    AC --> AD[Rahu-Mercury-Mars-Mars<br/>17 days]
    AC --> AE[Rahu-Mercury-Mars-Rahu<br/>1.2 months]
    AC --> AF[Rahu-Mercury-Mars-Jupiter<br/>1.1 months]
    AC --> AG[And 6 more Sookṣmas...]
    
    AD --> AH[Rahu-Mercury-Mars-Mars Sookṣma<br/>17-day micro-period<br/>FINEST TIMING LAYER]
    
    style A fill:#9D2B22,stroke:#9D2B22,stroke-width:3px,color:#fff
    style B fill:#FFE8ED,stroke:#B8415E
    style M fill:#EACEC6,stroke:#8B5A4A,stroke-width:2px
    style S fill:#F8F4EC,stroke:#6B5D3F,stroke-width:2px
    style AC fill:#DADBC7,stroke:#5B6147,stroke-width:2px
    style AH fill:#FFE8ED,stroke:#B8415E,stroke-width:3px
```

---

## Diagram 6: Lordship Network (Connecting System)

**How planets, signs, and houses interconnect through rulership:**

```mermaid
graph TD
    A[LORDSHIP SYSTEM] --> B[Sign Lordships<br/>Natural/Fixed]
    A --> C[House Lordships<br/>Functional/Variable]
    
    B --> D[Sun owns Leo]
    B --> E[Moon owns Cancer]
    B --> F[Mars owns Aries + Scorpio]
    B --> G[Mercury owns Gemini + Virgo]
    B --> H[Jupiter owns Sagittarius + Pisces]
    B --> I[Venus owns Taurus + Libra]
    B --> J[Saturn owns Capricorn + Aquarius]
    
    C --> K[Depends on Lagna]
    
    K --> L[Example: Leo Lagna]
    
    L --> M[1st House: Sun]
    L --> N[2nd + 11th: Mercury]
    L --> O[3rd + 10th: Venus]
    L --> P[4th + 9th: Mars<br/>YOGAKARAKA]
    L --> Q[5th + 8th: Jupiter]
    L --> R[6th + 7th: Saturn]
    L --> S[12th: Moon]
    
    P --> T[Mars Rules Two Houses<br/>CONNECTS 4th + 9th domains]
    
    T --> U[If Mars in 2nd Bhava:<br/>Home/Mother 4th<br/>+ Fortune/Dharma 9th<br/>both express through<br/>Wealth/Resources 2nd]
    
    N --> V[Mercury Rules Two Houses<br/>CONNECTS 2nd + 11th domains]
    
    V --> W[If Mercury in 3rd Bhava:<br/>Wealth 2nd<br/>+ Gains 11th<br/>both come through<br/>Skills/Communication 3rd]
    
    U --> X[FUNCTIONAL NATURE:<br/>Mars = Excellent<br/>Kendra + Trikona lord]
    
    W --> Y[FUNCTIONAL NATURE:<br/>Mercury = Beneficial<br/>Upachaya houses lord]
    
    X --> Z[During Mars Daśā:<br/>Activates 4th + 9th themes<br/>through 2nd Bhava placement]
    
    Y --> AA[During Mercury Daśā:<br/>Activates 2nd + 11th themes<br/>through 3rd Bhava placement]
    
    style A fill:#9D2B22,stroke:#9D2B22,stroke-width:3px,color:#fff
    style B fill:#EACEC6,stroke:#8B5A4A
    style C fill:#DADBC7,stroke:#5B6147
    style L fill:#F8F4EC,stroke:#6B5D3F,stroke-width:2px
    style P fill:#FFE8ED,stroke:#B8415E,stroke-width:2px
    style T fill:#FFE8ED,stroke:#B8415E
    style U fill:#EACEC6,stroke:#8B5A4A
```

---

## Diagram 7: Reading Synthesis Process

**How to combine all layers into a complete interpretation:**

```mermaid
graph TD
    A[START: Birth Chart Created] --> B[Step 1: Foundation]
    
    B --> C[Identify Lagna<br/>Rising sign at birth]
    B --> D[Find Lagna Lord<br/>Planet ruling Lagna sign]
    B --> E[Locate Lagna Lord<br/>Rāśi + Bhava position]
    
    C --> F[Step 2: Key Players]
    D --> F
    E --> F
    
    F --> G[Atma Karaka<br/>Highest degree planet]
    F --> H[Moon Position<br/>Mind & emotions]
    F --> I[Other Chara Karakas<br/>If using Jaimini]
    
    G --> J[Step 3: Map Landscape]
    H --> J
    I --> J
    
    J --> K[List All Planets<br/>With Rāśi + Bhava]
    J --> L[Note Stelliums<br/>3+ planets together]
    J --> M[Check Nodal Axis<br/>Rahu ↔ Ketu]
    J --> N[Identify Empty Houses<br/>Check their lords]
    
    K --> O[Step 4: Check Strength]
    L --> O
    M --> O
    N --> O
    
    O --> P[Rāśi Dignities<br/>Own/Exalt/Debilitated]
    O --> Q[Dig-Bala<br/>Directional strength]
    O --> R[Special Conditions<br/>Combust/Retrograde]
    
    P --> S[Step 5: Identify Patterns]
    Q --> S
    R --> S
    
    S --> T[Aspects - Dṛṣṭi<br/>Who looks where]
    S --> U[Yogas<br/>Special combinations]
    S --> V[Exchanges<br/>Parivartana]
    
    T --> W[Step 6: Understand Timing]
    U --> W
    V --> W
    
    W --> X[Current Mahādaśā<br/>Major period lord]
    W --> Y[Current Antaradaśā<br/>Sub-period lord]
    W --> Z[Check Placements<br/>Of dasha lords]
    
    X --> AA[Step 7: Synthesize]
    Y --> AA
    Z --> AA
    
    AA --> AB[Lagna + Lagna Lord<br/>= Life path framework]
    AA --> AC[Atma Karaka placement<br/>= Soul purpose]
    AA --> AD[Moon placement<br/>= Emotional nature]
    AA --> AE[Key themes<br/>Stelliums, nodal axis]
    AA --> AF[Current timing<br/>Active dasha themes]
    
    AB --> AG[BUILD NARRATIVE]
    AC --> AG
    AD --> AG
    AE --> AG
    AF --> AG
    
    AG --> AH[COMPLETE READING<br/>All layers integrated<br/>Coherent life story]
    
    style A fill:#9D2B22,stroke:#9D2B22,stroke-width:3px,color:#fff
    style B fill:#FFE8ED,stroke:#B8415E
    style F fill:#EACEC6,stroke:#8B5A4A
    style J fill:#F8F4EC,stroke:#6B5D3F
    style O fill:#DADBC7,stroke:#5B6147
    style S fill:#EACEC6,stroke:#8B5A4A
    style W fill:#FFE8ED,stroke:#B8415E
    style AA fill:#F8F4EC,stroke:#6B5D3F
    style AG fill:#FFE8ED,stroke:#B8415E,stroke-width:2px
    style AH fill:#9D2B22,stroke:#9D2B22,stroke-width:3px,color:#fff
```

---

## Diagram 8: Dignities and Strengths

**How planetary strength is measured through multiple factors:**

```mermaid
graph TD
    A[PLANETARY STRENGTH] --> B[Rāśi-Based Dignity<br/>Sign Position]
    A --> C[Bhava-Based Strength<br/>House Position]
    A --> D[Condition Factors<br/>Special States]
    
    B --> E[Exaltation - Uccha<br/>Maximum expression<br/>Example: Sun in Aries]
    B --> F[Own Sign - Sva-graha<br/>Comfortable power<br/>Example: Sun in Leo]
    B --> G[Mūlatrikoṇa<br/>Root strength<br/>Example: Sun 0-20° Leo]
    B --> H[Friend's Sign - Mitra<br/>Comfortable<br/>Natural friendship]
    B --> I[Neutral Sign - Sama<br/>Moderate function]
    B --> J[Enemy Sign - Śatru<br/>Uncomfortable<br/>Natural enmity]
    B --> K[Debilitation - Nīcha<br/>Weakened expression<br/>Example: Sun in Libra]
    
    C --> L[Directional Strength<br/>Dig-Bala]
    
    L --> M[Sun/Mars strongest<br/>10th Bhava]
    L --> N[Moon/Venus strongest<br/>4th Bhava]
    L --> O[Jupiter/Mercury strongest<br/>1st Bhava]
    L --> P[Saturn strongest<br/>7th Bhava]
    
    D --> Q[Combustion<br/>Within 10° of Sun<br/>Weakened]
    D --> R[Retrograde<br/>Apparent backward motion<br/>Intensified/internalized]
    D --> S[Planetary War<br/>Close conjunction<br/>Lower degree loses]
    
    E --> T[SYNTHESIS:<br/>Strong planet = Better results]
    K --> U[SYNTHESIS:<br/>Weak planet = Challenged results<br/>BUT growth opportunity]
    
    M --> V[COMBINED STRENGTH:<br/>Multiple factors matter<br/>Example: Debilitated planet<br/>with Dig-Bala<br/>= Mixed strength]
    Q --> V
    R --> V
    
    T --> W[Apply to interpretation:<br/>Strong planets = Resources<br/>Weak planets = Lessons]
    U --> W
    V --> W
    
    style A fill:#9D2B22,stroke:#9D2B22,stroke-width:3px,color:#fff
    style B fill:#EACEC6,stroke:#8B5A4A
    style C fill:#DADBC7,stroke:#5B6147
    style D fill:#F8F4EC,stroke:#6B5D3F
    style E fill:#F8F4EC,stroke:#6B5D3F
    style K fill:#FFE8ED,stroke:#B8415E
    style L fill:#DADBC7,stroke:#5B6147
    style W fill:#9D2B22,stroke:#9D2B22,stroke-width:2px,color:#fff
```

---

## How These Diagrams Relate

**Reading order:**

1. **Complete System Hierarchy** - Overview of all 10 layers
2. **Dual-Coordinate System** - Core principle (Rāśi + Bhava)
3. **12 Rāśis** - Quality system details
4. **12 Bhavas** - Domain system details
5. **Vimśottarī Daśā** - Timing system details
6. **Lordship Network** - Connection system
7. **Reading Synthesis** - How to combine everything
8. **Dignities and Strengths** - Measuring planetary power

**Each diagram expands on different aspects of the canonical system.**

---

## Notes On Notation

**Throughout these diagrams, you'll see:**

**Canonical dual-coordinate notation:**
- `[Planet] in [Rāśi] → [Bhava]`
- Example: `Mercury in Scorpio → 3rd Bhava`

**Lordship notation:**
- `Planet owns Sign`
- `Planet rules House(s)`

**Daśā notation:**
- `Mahādaśā-Antaradaśā-Pratyantardaśā-Sookṣma`
- Example: `Rahu-Mercury-Mars-Mars`

**This notation system is consistent throughout the Reference vault.**

---

## Using These Diagrams With Your Chart

**These are CANONICAL diagrams (the system itself).**

**To apply to your specific chart:**

1. Use these diagrams to understand the STRUCTURE
2. Then apply the structure to your birth data
3. Your personal chart follows these same rules
4. See your Master Vault for your specific data

**The system is universal. Your data is unique.**

**But the canonical structure applies to everyone.**

---

## Color Legend

**Diagram colors match your custom Obsidian theme:**

- **#FFE8ED** (soft pink) - Major layers, important transitions
- **#EACEC6** (peachy beige) - Information/details
- **#F8F4EC** (cream) - Success states, completion
- **#DADBC7** (sage) - Tips, helpful concepts
- **#9D2B22** (red) - Critical points, synthesis

**These match your custom CSS callout colors for consistency.**

---

*These diagrams render automatically in Obsidian Reading mode.*  
*To edit, switch to Editing mode and modify the Mermaid code.*  
*All diagrams follow the canonical Jyotisha system established in the Reference vault.*
