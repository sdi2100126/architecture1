# Priority Matrix
## Computer Architecture Course (NKUA DIT)

Topic priorities based on exam frequency, importance, and weight in grading.

## Priority Levels
- **CRITICAL**: Must know - appears in nearly every exam, high point value, foundational to other topics
- **HIGH**: Important - appears frequently, significant point value, builds on critical topics
- **MEDIUM**: Moderate frequency - appears in most exams, moderate point value
- **LOW**: Less frequent - appears occasionally, lower point value, specialized applications

## Detailed Priority Breakdown

### CRITICAL Priority (Master These First)

#### 1. Performance Calculation Fundamentals
**Why Critical**: Appears in virtually every exam question, forms basis for 30-40% of points
**Topics**:
- CPU Execution Time = IC × CPI / f
- CPI calculation (weighted average)
- MIPS/MFLOPS calculations
- Speedup and Amdahl's Law
- Unit conversions (GHz↔Hz, ns↔s)
**Evidence**: 
- 2021 Part 1 Q1: Execution time with instruction mix
- 2021 Part 2 Q6: MIPS calculation
- 2021 On-site Q2: SPEC ratios (performance-related)
- 2024 Solutions: Multiple execution time problems
**Study Focus**: 
- Memorize formulas cold
- Practice unit conversions until automatic
- Work multi-step problems mixing these concepts

#### 2. Machine Code Decoding/Encoding
**Why Critical**: Appears in every exam, tests deep understanding of ISA
**Topics**:
- RISC-V instruction formats (R, I, S, B, U, J)
- Opcode and funct field identification
- Immediate extraction and sign extension
- Register numbering conventions
**Evidence**:
- 2021 Part 1 Q4: Decoding 0x0031c2b3 and 0xffa28293
- 2021 Part 2 Q8: Machine code identification
- 2021 On-site Q8: Register determination from memory (indirect decoding)
- 2024 Solutions: Encoding/decoding problems
**Study Focus**:
- Know bit positions for each format cold
- Practice hex→binary→instruction conversion
- Understand sign extension rules for each type

#### 3. Pipeline Hazard Analysis
**Why Critical**: Appears frequently, tests understanding of pipelining concepts
**Topics**:
- 5-stage pipeline stages (IF, ID, EX, MEM, WB)
- Data hazards (RAW, WAR, WAW) and forwarding
- Control hazards (branches) and prediction
- Structural hazards
- Stall cycle calculation
**Evidence**:
- 2021 Part 2 Q9: Pipeline timing with given latencies
- 2021 On-site Q6: SPEC and pipeline performance
- 2024 Solutions: Pipeline stall problems
**Study Focus**:
- Memorize hazard resolutions (when forwarding works/stalls needed)
- Practice drawing pipeline diagrams
- Understand branch penalty calculation

### HIGH Priority (Important - Strong Secondary Focus)

#### 4. IEEE 754 Floating Point
**Why High**: Appears in most exams, important for numerical understanding
**Topics**:
- Format: 1 sign, 8 exponent, 23 fraction bits (single-precision)
- Value calculation: (-1)^s × (1+f) × 2^(e-127)
- Special values: zero, infinity, NaN, denormals
- Spacing between floating point numbers
**Evidence**:
- 2021 Part 1 Q3: Bit manipulation (related)
- 2021 Part 2 Q5: Floating point problems
- 2021 On-site Q5: IEEE 754 conversion
- 2024 Solutions: IEEE 754 problems
**Study Focus**:
- Know binary structure and bit positions
- Practice conversions between hex, binary, decimal
- Memorize special cases and spacing formula

#### 5. Power and Energy Calculations
**Why High**: Appears in most exams, important for modern design considerations
**Topics**:
- Dynamic power: P = α × C × V² × f
- Energy: E = P × T
- Energy per instruction
- Static power considerations
**Evidence**:
- 2021 Part 2 Q3: Power calculation problem
- 2021 On-site Q3: Power and energy calculations
- 2024 Solutions: Power/energy problems
**Study Focus**:
- Memorize power formula (watch for V² term)
- Practice unit conversions (pF↔F, ns↔s)
- Understand activity factor (α) concept

#### 6. Single-cycle vs Multicycle Datapath
**Why High**: Tests understanding of design trade-offs
**Topics**:
- Single-cycle: long clock period, CPI=1
- Multicycle: shorter clock period, variable CPI
- Cycle time determination for both approaches
- Performance comparison
**Evidence**:
- 2021 Part 2 Q10: Single-cycle vs multi-cycle timing
- 2021 On-site Q10: Datapath timing comparison
- 2024 Solutions: Single-cycle vs multi-cycle problems
**Study Focus**:
- Know how to find critical path for single-cycle
- Know typical cycle counts for instruction types in multi-cycle
- Practice comparing execution times

#### 7. Assembly Language Programming
**Why High**: Fundamental skill for ISA understanding
**Topics**:
- Basic instruction semantics
- Register usage and calling conventions
- Control flow constructs (loops, conditionals)
- System calls (ecall)
- Array and string processing
**Evidence**:
- Throughout exercises (especially RISC-V exercises file)
- 2021 Part 1 Q3: Register manipulation
- 2021 Part 2 Q1: Register initialization
- Implicit in many problems requiring code understanding
**Study Focus**:
- Know instruction effects on registers/memory
- Practice writing simple loops and conditionals
- Understand stack usage for function calls

### MEDIUM Priority (Important but Less Frequent)

#### 8. SPEC Ratio Calculations
**Why Medium**: Appears in several exams, important for benchmarking
**Topics**:
- SPEC ratio = Reference Time / Execution Time
- Using SPEC ratios to compare systems
- Combining with performance formulas
**Evidence**:
- 2021 On-site Q2: SPEC ratios explicitly given
- 2021 Part 2 Q4: SPEC-related calculations (implied)
- 2024 Solutions: SPEC problems
**Study Focus**:
- Know formula and that higher SPEC = better performance
- Practice combining with execution time formula
- Understand SPECint vs SPECfp distinction

#### 9. Memory Hierarchy (Cache)
**Why Medium**: Fundamentally important but less exam focus recently
**Topics**:
- Hit time, miss rate, miss penalty
- AMAT = Hit_time + Miss_rate × Miss_penalty
- Hit rate calculations
- Multi-level cache considerations
**Evidence**:
- Less explicit in recent exams but foundational
- May appear in conceptual questions
- Important for understanding memory performance
**Study Focus**:
- Know AMAT formula
- Practice miss rate calculations
- Understand trade-offs in cache design

#### 10. Cost Analysis
**Why Medium**: Important for business/engineering decisions but less frequent
**Topics**:
- Dies per wafer calculation
- Yield modeling
- Cost per die
- Cost-performance analysis
**Evidence**:
- 2021 Part 1 Q7: Cost calculation problem
- 2021 On-site Q7: Cost analysis
- 2024 Solutions: Cost problems
**Study Focus**:
- Know dies per wafer ≈ π × R² / A_die
- Practice yield calculations
- Understand cost vs. performance trade-offs

### LOW Priority (Specialized Applications)

#### 11. Instruction Replacement Problems
**Why Low**: Specialized optimization problems
**Topics**:
- Modifying instruction mix to meet performance targets
- Solving for instruction frequencies
- Trade-offs between different instruction types
**Evidence**:
- 2021 Part 2 Q9: Instruction replacement to meet timing
- 2021 On-site Q9: Similar problems
- 2024 Solutions: Replacement/modification problems
**Study Focus**:
- Practice setting up and solving linear equations
- Understand how replacing instructions affects CPI
- Check solutions are in valid range [0,1] for frequencies

#### 12. Advanced Pipeline Topics
**Why Low**: Specific implementations less frequently tested
**Topics**:
- Multi-issue pipelines
- Out-of-order execution
- Advanced branch predictors
- Exception handling in pipelines
**Evidence**:
- Less explicit in recent exams
- May appear in conceptual or advanced questions
**Study Focus**:
- Know basic 5-stage pipeline thoroughly first
- Advanced topics build on these fundamentals

#### 13. I/O Systems
**Why Low**: Important but less exam focus in recent years
**Topics**:
- Programmed I/O vs interrupt-driven vs DMA
- Bus architectures
- I/O performance measurement
**Evidence**:
- Not prominent in recent exam samples
- Covered in lectures but less tested
**Study Focus**:
- Know basic I/O concepts
- Understand trade-offs between I/O methods

#### 14. Multiprocessing and Coherence
**Why Low**: Important for modern systems but less exam focus
**Topics**:
- Flynn's taxonomy (SISD, SIMD, MIMD)
- Cache coherence protocols
- Synchronization primitives
- Memory consistency models
**Evidence**:
- May appear in conceptual questions
- Less numerical problem focus
**Study Focus**:
- Know basic taxonomy
- Understand why coherence is needed
- Know basic synchronization approaches

## Study Recommendations by Priority

### CRITICAL (60-70% of study time)
1. Performance formulas: T = IC × CPI / f, MIPS, Speedup, Amdahl's Law
2. Machine code decoding: formats, bit extraction, sign extension
3. Pipeline hazards: forwarding rules, stall counting, branch penalties

### HIGH (20-25% of study time)
1. IEEE 754: format, conversions, special cases
2. Power/energy: P = αCV²f, E = Pt
3. Datapath comparison: single-cycle vs multi-cycle timing
4. Assembly programming: instruction effects, control flow

### MEDIUM (10-15% of study time)
1. SPEC ratios: formula and interpretation
2. Memory hierarchy: AMAT, hit/miss calculations
3. Cost analysis: dies per wafer, yield, cost per die
4. Instruction replacement: setting up and solving equations

### LOW (0-5% of study time)
1. Specialized topics as time permits
2. Focus on strengthening CRITICAL and HIGH areas first
3. Only investigate LOW priority if strong foundation elsewhere

## Verification of Readiness
Before exam, ensure you can:
- [ ] Solve any performance calculation in under 2 minutes
- [ ] Decode any 32-bit hex instruction to assembly in under 3 minutes
- [ ] Analyze pipeline hazards for any 5-instruction sequence
- [ ] Convert between IEEE 754 hex and decimal for normal numbers
- [ ] Calculate dynamic power given C, V, f, α
- [ ] Explain the difference between single-cycle and multi-cycle approaches
- [ ] Calculate AMAT given hit time, miss rate, miss penalty
- [ ] Solve a simple cost per die problem
- [ ] Write assembly code for a simple loop that sums an array

This priority matrix should help focus study efforts where they will yield the greatest return on investment for exam preparation.