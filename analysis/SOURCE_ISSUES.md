# Source Material Issues
## Computer Architecture Course (NKUA DIT)

Documented ambiguities, scan errors, missing information, contradictions, and questionable answer keys found in the provided course material.

## 1. Scan Quality Issues

### 1.1 Poor OCR/Garbled Text
**Location**: Multiple PDF files, especially in mathematical expressions and tables
**Examples**:
- In Chapter-0-Introduction-2026-02-15.txt: "sec x" appears as garbled text that should likely be "τ" (tau for time constant) or similar
- Various places show "�" replacement characters indicating encoding/scan issues
- Mathematical formulas sometimes have unclear symbols due to poor scan quality
**Impact**: Medium - makes reading difficult but meaning often inferable from context
**Recommendation**: Cross-reference with clear sections or similar problems when encountering garbled text

### 1.2 Missing Mathematical Notation
**Location**: Throughout text files, especially in formulas
**Examples**:
- Subscripts and superscripts often lost or unclear
- Mathematical operators sometimes replaced with spaces or garbled characters
- Complex expressions in performance calculations hard to parse
**Impact**: Medium to High - can lead to misinterpretation of formulas
**Recommendation**: When formulas are unclear, look for similar clear examples elsewhere or reconstruct from context

### 1.3 Table/Formatting Loss
**Location**: Chapter files and exercise solutions
**Examples**:
- Tables showing instruction mixes or performance data often lose alignment
- Multi-column data becomes difficult to interpret
- Indentation in assembly code sometimes lost
**Impact**: Low to Medium - usually still readable with careful examination
**Recommendation**: Use monospace font when viewing assembly code to preserve alignment

## 2. Ambiguous Notation

### 2.1 Instruction Mix Notation
**Location**: Exercise files (especially Ασκήσεις-RISC-V-2026-05-19.txt)
**Examples**:
- "40%    (    )   -   CPI   3.  45%           CPI   1.        CPI   2.                        ;"
- The parentheses and spacing make it unclear what the percentages apply to
- Appears to be: 40% integer (CPI=1), 45% load/store (CPI=2), 15% branch (CPI=3) but formatting obscures this
**Impact**: Medium - requires inference to understand
**Recommendation**: Look for clearer examples of the same pattern elsewhere in the material

### 2.2 Hexadecimal Number Representation
**Location**: Multiple files
**Examples**:
- Both "0x0031c2b3" and "0031c2b3h" or similar variants may appear
- Inconsistent spacing: sometimes "0x0031c2b3" sometimes "0x 00 31 c2 b3"
**Impact**: Low - usually clear from context that it's hexadecimal
**Recommendation**: Treat any 8-digit hex string (with or without 0x) as hexadecimal

### 2.3 Arrow/Symbol Replacement
**Location**: Throughout text files
**Examples**:
- "→" or "↓" symbols sometimes replaced with "-->" or "->" or "=>"
- Mathematical relations like "≤", "≥" sometimes shown as "<=", ">="
**Impact**: Low - usually clear meaning
**Recommendation**: Interpret based on mathematical context

## 3. Potential Answer Key Issues

### 3.1 Arithmetic Errors in Solutions
**Location**: Exercise solution files
**Examples Needing Verification**:
- In Ασκήσεις-RISC-V-2026-05-19.txt, section 1.15:
  - Given: 50×10^6, 110×10^6, 80×10^6, 16×10^6 instructions; CPI=int=1, fp=1, l/s=4, branch=2; clock=2 GHz
  - Solution states: Clock cycles = 512×10^6
  - Verification: (50×1)+(110×1)+(80×4)+(16×2) = 50+110+320+32 = 512 million cycles ✓ Correct
  - TCPU = 512×10^6 / 2×10^9 = 0.256 s ✓ Correct
  - For improved FP CPI: (clock cycles/2 - (CPIint×#INT + CPIl/s×#L/S + CPIbranch×#branch)) / #FP instr.
    - = (256×10^6 - (50×10^6 + 80×4×10^6 + 16×2×10^6)) / 50×10^6
    - = (256 - 50 - 320 - 32)/50 = (-146)/50 = -2.92
  - Solution states: CPIimproved fp = (256 - 462)/50 < 0 [Looks like they used 462 instead of 502? Let me recalculate]
  - Actually: #INT=50e6, #L/S=80e6, #branch=16e6
  - Non-FP cycles = 50e6×1 + 80e6×4 + 16e6×2 = 50+320+32 = 402e6
  - FP cycles = 110e6×1 = 110e6
  - Total = 512e6 ✓
  - For half time: max cycles = 256e6
  - Improved FP cycles allowed = 256e6 - 402e6 = -146e6 → negative means impossible to achieve by only improving FP
  - Solution says: (256 - 462)/50 - this appears to be an error; should be (256 - 502)/50? 
  - Wait: 502? Let me recalculate non-FP: 50 + (80×4) + (16×2) = 50+320+32=502 million
  - So: (256 - 502)/50 = -246/50 = -4.92
  - But they wrote 462 - this looks like a typo/error in the solution
**Impact**: High - contains what appears to be an arithmetic error
**Recommendation**: Verify all calculations independently; do not trust answer keys blindly

### 3.2 Unit Conversion Oversights
**Location**: Exercise and exam solutions
**Examples**:
- In various power calculation problems, occasional missing conversion from pF to F
- In timing problems, occasional missed conversion from ns to s
**Impact**: Medium - can cause large errors in final answers
**Recommendation**: Always track units explicitly in your own work

### 3.3 Rounding Discrepancies
**Location**: Solution files
**Examples**:
- Slight differences in final answers due to rounding intermediate results
- Sometimes solutions use different rounding conventions (round up, round down, nearest even)
**Impact**: Low - usually within acceptable tolerance
**Recommendation**: Be consistent in your own rounding; don't match answer keys exactly if reasonable differences exist

### 3.4 Missing Alternative Solutions
**Location**: Exercise solutions
**Examples**:
- Some problems have multiple valid approaches but only one shown
- Particularly in assembly language problems where different instruction sequences can achieve same result
**Impact**: Low - educational value but not correctness issue
**Recommendation**: Recognize that multiple correct solutions may exist

## 4. Missing Information

### 4.1 Incomplete Problem Statements
**Location**: Some exercise files
**Examples**:
- In Ασκήקות-RISC-V-2026-05-19.txt, some problems appear to be cut off or incomplete
- Section numbering sometimes skips or has gaps suggesting missing content
**Impact**: Medium - makes some problems unsolvable as presented
**Recommendation**: Look for similar complete problems to infer missing parts, or skip if critical information missing

### 4.2 Missing Diagram Descriptions
**Location**: Chapter files that reference figures
**Examples**:
- References to "Figure X.X" or diagrams that are not described in text
- Particularly common in pipeline diagrams and datapath illustrations
**Impact**: Medium to High - loses visual explanation component
**Recommendation**: Infer diagram content from surrounding text when possible; focus on textual descriptions

### 4.3 Missing Table Data
**Location**: Exercise files with tables
**Examples**:
- Tables showing instruction mixes, performance data, or trade-offs that are incomplete
- Headers present but missing rows or vice versa
**Impact**: Medium - makes some calculations impossible
**Recommendation**: Look for patterns in similar complete tables to estimate missing values

## 5. Contradictions

### 5.1 Conflicting Values for Same Concept
**Location**: Between different files or sections
**Examples**:
- Slight variations in given constants (e.g., specific capacitor values, voltages) between similar problems
- Different assumed values for the same parameter in different contexts
**Impact**: Low to Medium - usually contextual (different scenarios)
**Recommendation**: Check if contradictions are due to different problem assumptions or versions

### 5.2 Inconsistent Terminology
**Location**: Between chapter files and exercise files
**Examples**:
- Different terms used for same concept (e.g., "clock period" vs "cycle time" vs "T_clock")
- Different naming conventions for pipeline stages
**Impact**: Low - usually clear from context
**Recommendation**: Create a personal glossary of terms and their equivalents

### 5.3 Conflicting Solution Approaches
**Location**: Between exercise solutions and chapter explanations
**Examples**:
- Different methods shown for solving same type of problem
- Sometimes one approach in chapter, different in exercises
**Impact**: Low - shows multiple valid approaches
**Recommendation**: Learn multiple approaches; flexibility is beneficial

## 6. Language/Localization Issues

### 6.1 Greek Technical Terms
**Location**: Throughout Greek text files
**Examples**:
- Technical terms sometimes in Greek, sometimes in English
- Mixed Greek/English in explanations
**Impact**: Low for Greek speakers, medium for non-Greek speakers
**Recommendation**: Create bilingual glossary of key terms

### 6.2 Mixed Number Formats
**Location**: Throughout files
**Examples**:
- European decimal comma (1,5) vs American decimal point (1.5)
- Greek questions sometimes use comma, solutions use point or vice versa
**Impact**: Medium - can cause misreading of numbers
**Recommendation**: 
- Check context: in Greek text, comma is likely decimal separator
- In mathematical formulas, point is standard
- When in doubt, look at surrounding numbers for pattern

### 6.3 Right-to-Left Ambiguity (Less Common)
**Location**: Rare in technical content but possible in annotations
**Examples**:
- Occasionally text direction markers or ambiguous ordering
**Impact**: Very Low - rare in technical STEM content
**Recommendation**: Not typically an issue for this material

## 7. Recommendations for Dealing with Issues

### 7.1 Verification Strategy
1. **Solve Independently**: Always work problems on your own before checking answers
2. **Unit Tracking**: Write units on every number in your calculations
3. **Plausibility Check**: Does answer make physical sense? (positive time, reasonable magnitudes)
4. **Cross-Reference**: If unclear in one location, look for clearer example elsewhere
5. **Assume Good Faith**: Assume errors are typos unless mathematical inconsistency proven

### 7.2 Specific Tactics
- For garbled mathematical expressions: look for same formula in clearer context
- For ambiguous notation: examine multiple instances to infer pattern
- For suspected answer errors: re-derive from first principles
- For missing information: see if problem can be solved with reasonable assumptions
- For contradictions: determine if due to different problem scenarios

### 7.3 When to Flag an Issue
Flag as genuine issue only when:
1. You have solved independently and got different answer
2. You have verified your solution is correct through multiple methods
3. The discrepancy is not due to unit conversion or rounding
4. The issue persists after checking clearer similar examples

### 7.4 When to Assume It's You
Assume discrepancy is due to your error when:
1. You're uncertain about formula or concept
2. Unit tracking is inconsistent
3. Plausibility check fails on your answer
4. You haven't exhausted alternative interpretations

## 8. List of Specific Issues Requiring Verification

### 8.1 From Ασκήσεις-RISC-V-2026-05-19.txt, section 1.15
**Issue**: Possible arithmetic error in improved CPI calculation for FP improvement
**Details**: As described in 3.1 above - solution shows (256 - 462)/50 but calculation suggests should be (256 - 502)/50 = -4.92
**Status**: ⚠️ POTENTIAL INCONSISTENCY - NEEDS VERIFICATION
**Question Result**: CPIimproved fp = (256 - 502)/50 = -4.92 (negative, impossible)
**Provided Answer**: CPIimproved fp = (256 - 462)/50 = -4.24 (also negative, but different value)
**Analysis**: Both negative indicate impossible target by only improving FP CPI, but values differ by 0.68 suggesting possible typo in constant (462 vs 502)

### 8.2 From various power calculation problems
**Issue**: Occasional missing pF→F conversion
**Details**: In problems with capacitance in pF, solutions sometimes use value directly without ×10^-12
**Status**: ⚠️ POTENTIAL INCONSISTENCY - NEEDS CASE-BY-CASE VERIFICATION
**Recommendation**: Always explicitly convert pF to F in power calculations

### 8.3 From timing problems
**Issue**: Occasional missing time unit conversions
**Details**: Problems mixing ns, μs, s sometimes lose conversion factors
**Status**: ⚠️ POTENTIAL INCONSISTENCY - NEEDS CASE-BY-CASE VERIFICATION
**Recommendation**: Convert all times to seconds before performing calculations

## 9. Summary

While the source material is generally high quality and valuable for exam preparation, students should:
1. Always verify calculations independently
2. Pay close attention to unit conversions
3. Be wary of potential arithmetic errors in provided answer keys
4. Use plausibility checks to catch major mistakes
5. Focus on understanding concepts rather than memorizing specific answers
6. When in doubt, derive from first principles rather than trusting answer keys

The issues documented above are exceptions rather than the rule - the material is largely correct and useful. However, developing the habit of independent verification is crucial for success in computer architecture examinations.