# Exam Pattern Analysis
## Computer Architecture Course (NKUA DIT)

Based on analysis of provided examination papers and answer keys:
- computer-architecture-I-2021-06-June-Part1-EclassANSWERS.pdf
- computer-architecture-I-2021-06-June-Part2-EclassANSWERS.pdf  
- computer-architecture-I-2021-06-June-Part2-OnSiteANSWERS.pdf
- Αρχιτεκτονικη-2024-sols (1).pdf (2024 solutions)

## Recurring Topics and Question Types

### 1. Performance Calculation Problems (CRITICAL - appears in every exam)
**Recognition**: Given instruction mix percentages, CPI values for different instruction types, clock frequency, calculate execution time, CPI, or required improvements.

**Formulas Used**:
- CPU Time = IC × CPI × T
- CPI = Σ(CPI_i × IC_i) / IC_total  (weighted average)
- IC = total instruction count
- T = clock cycle time = 1 / f
- f = clock frequency
- MIPS = IC / (Execution Time × 10^6)

**Typical Variations**:
- Calculate total execution time given instruction mix and CPI values
- Calculate overall CPI given instruction mix
- Determine required CPI improvement for a specific instruction type to meet performance target
- Compare performance between two processors with different clock rates and CPI values
- Calculate speedup after optimizing specific instruction types

**Common Traps**:
- Forgetting to convert units (GHz to Hz, nanoseconds to seconds)
- Mixing up instruction count vs. percentage
- Incorrectly calculating weighted average CPI
- Not inverting clock frequency to get clock period when needed

**Examples from Exams**:
- 2021 Part 1 Q1: Given 2.5 GHz, 40% int (CPI=1), 45% load/store (CPI=2), 15% branch (CPI=3), calculate execution time for 4e9 instructions
- 2021 Part 2 Q6: MIPS rating calculation with given instruction mix and CPI values
- 2021 On-site Q2: SPEC ratio calculations
- 2024 Solutions: Various performance calculation problems

### 2. Machine Code Decoding / Encoding Problems (HIGH - appears frequently)
**Recognition**: Given hexadecimal machine code instruction, identify the instruction, operands, or operation. Or given assembly instruction, produce machine code.

**Required Knowledge**:
- RISC-V instruction formats (R-type, I-type, S-type, B-type, U-type, J-type)
- Bit field extraction: opcode, rd, funct3, rs1, rs2, funct7, immediate
- Little-endian byte ordering
- Opcode and funct values for common instructions

**Formulas/Procedures**:
- For I-type immmediate: imm[11:0] = bits[31:20] (sign-extended)
- For S-type immmediate: imm[11:5] = bits[31:25], imm[4:0] = bits[11:7]
- For B-type immmediate: imm[12|10:5|4:1|11] = bits[31|30:25|11:8|7] (sign-extended)
- For U-type immmediate: imm[31:12] = bits[31:12] << 12
- For J-type immmediate: imm[20|10:1|11|19:12] = bits[31|30:21|20|19:12] (sign-extended)

**Common Traps**:
- Incorrect bit field extraction (wrong bit ranges)
- Forgetting sign extension for immediates
- Confusing instruction formats (mixing up R-type vs I-type, etc.)
- Not handling two's complement correctly for negative immediates
- Little-endian byte ordering confusion when examining memory dumps

**Examples from Exams**:
- 2021 Part 1 Q4: Decoding 0x0031c2b3 and 0xffa28293 to identify instructions
- 2021 Part 2 Q8: Identifying instruction from machine code
- 2021 On-site Q8: Register value identification from memory dump
- 2024 Solutions: Machine code encoding/decoding problems

### 3. Pipeline Hazard and Stall Problems (HIGH - appears frequently)
**Recognition**: Given a pipeline diagram or instruction sequence, identify hazards, calculate stalls, or determine CPI with stalls.

**Required Knowledge**:
- 5-stage RISC-V pipeline (IF, ID, EX, MEM, WB)
- Data hazards (RAW, WAR, WAW) and forwarding solutions
- Control hazards (branch misprediction) and branch delay slots
- Structural hazards (resource conflicts)
- Stall cycles calculation
- Ideal pipeline CPI = 1, actual CPI = 1 + stall frequency

**Formulas/Procedures**:
- Ideal execution time for n instructions: (n + k - 1) × T where k = number of stages
- With stalls: CPI = 1 + average stalls per instruction
- Speedup = Time_nonpipelined / Time_pipelined
- Branch penalty calculation based on misprediction rate

**Common Traps**:
- Incorrectly identifying hazard type (RAW vs WAR vs WAW)
- Forgetting that forwarding can eliminate some stalls
- Miscounting stall cycles
- Not accounting for branch delay in pipeline
- Confusing latency vs. throughput

**Examples from Exams**:
- 2021 Part 2 Q9: Pipeline timing with given latencies (ALU=90psec, etc.)
- 2021 On-site Q6: SPEC ratios and pipeline performance
- 2024 Solutions: Pipeline stall calculation problems

### 4. Single-cycle vs Multicycle Datapath Problems (MEDIUM)
**Recognition**: Given functional unit delays (memory, ALU, etc.), calculate clock cycle time for single-cycle vs multicycle implementations.

**Required Knowledge**:
- Single-cycle: Clock period = max(all functional unit delays in critical path)
- Multicycle: Clock period = max(individual functional unit delay)
- CPI calculation for multicycle based on instruction type and required cycles

**Formulas/Procedures**:
- Single cycle: T_clk = max(T_mem, T_alu, T_regfile, ...)
- Multicycle: T_clk = max(T_mem, T_alu, ...) and CPI varies by instruction type
- Overall CPI = Σ(fraction_i × cycles_i)

**Common Traps**:
- Forgetting certain functional units in critical path calculation
- Incorrectly assigning cycle counts to instruction types in multicycle
- Not accounting for register file read/write timing

**Examples from Exams**:
- 2021 Part 2 Q10: Single-cycle vs multi-cycle datapath timing
- 2021 On-site Q10: Memory timing calculations
- 2024 Solutions: Datapath timing problems

### 5. Floating Point / IEEE 754 Problems (MEDIUM)
**Recognition**: Given hexadecimal representation or decimal value, convert between IEEE 754 single-precision format and decimal, or perform floating-point operations.

**Required Knowledge**:
- IEEE 754 single-precision format: 1 sign bit, 8 exponent bits, 23 fraction bits
- Value = (-1)^s × (1 + fraction) × 2^(exponent - 127)
- Special values: zero, infinity, NaN
- Denormalized numbers
- Rounding modes

**Formulas/Procedures**:
- Decimal to IEEE 754: normalize, calculate exponent, extract fraction
- IEEE 754 to decimal: (-1)^s × (1.f) × 2^(e-127)
- Hex to binary conversion
- Binary fraction to decimal conversion

**Common Traps**:
- Forgetting the implicit leading 1 in significand
- Incorrect bias calculation (should be 127 for single-precision)
- Mishandling special cases (zero, denormalized, infinity, NaN)
- Incorrect hex to binary conversion
- Floating-point precision issues

**Examples from Exams**:
- 2021 Part 1 Q3: MIPS register manipulation problem (bit shifting)
- 2021 Part 2 Q5: Floating point problems
- 2021 On-site Q5: Floating point conversion
- 2024 Solutions: IEEE 754 conversion problems

### 6. Power and Energy Problems (MEDIUM)
**Recognition**: Given capacitance, voltage, frequency, activity factor, calculate power consumption or energy per instruction.

**Required Knowledge**:
- Dynamic Power = α × C × V² × f
- Static Power (leakage) - often given or assumed constant
- Energy = Power × Time
- Energy per instruction = Total Energy / Instruction Count

**Formulas/Procedures**:
- P_dynamic = α × C × V² × f
- P_total = P_dynamic + P_static
- E = P × t
- Energy per instruction = E / IC

**Common Traps**:
- Using peak vs. average values incorrectly
- Forgetting units (picofarads, nanoseconds, etc.)
- Not accounting for activity factor (α)
- Confusing power and energy calculations

**Examples from Exams**:
- 2021 Part 2 Q3: Power calculation problem
- 2021 On-site Q3: Power and energy calculations
- 2024 Solutions: Power/energy problems

### 7. Cost Analysis Problems (LOW-MEDIUM)
**Recognition**: Given die size, defect rate, wafer size, calculate cost per chip or similar cost metrics.

**Required Knowledge**:
- Dies per wafer = π × (wafer_radius)^2 / die_area  (approximately)
- Good dies per wafer = Dies per wafer × yield
- Cost per die = Wafer cost / Good dies per wafer
- May include testing and packaging costs

**Formulas/Procedures**:
- Die area calculation (usually given)
- Yield modeling (often simplified)
- Cost breakdown analysis

**Common Traps**:
- Incorrect area calculation (forgetting π, using diameter instead of radius)
- Mishandling yield percentages
- Not accounting for wafer edge effects (simplified models often used in problems)

**Examples from Exams**:
- 2021 Part 1 Q7: Cost calculation problem
- 2021 On-site Q7: Cost analysis
- 2024 Solutions: Cost problems

## Difficulty Distribution
- **Easy Points (30-40% of marks)**: Basic definition questions, simple unit conversions, straightforward CPI calculations with given numbers
- **Medium Difficulty (40-50% of marks)**: Multi-step performance calculations, pipeline hazard analysis, medium-complexity assembly tracing
- **Hard/Difficult (10-20% of marks)**: Complex multi-part problems requiring synthesis of multiple concepts, tricky pipeline scenarios, complex floating-point edge cases

## Question Format Patterns
1. **Multi-part Numerical Problems**: Main question with subparts (a), (b), (c)... each building on previous or testing related concepts
2. **True/False with Justification**: Statements to mark as true/false and explain why
3. **Assembly Code Analysis**: Given, Determine Outcome**: Given assembly snippet, determine register/memory values after execution
4. **Machine Code Given, Determine Instruction**: Given hexadecimal, decode to assembly
5. **Performance Comparison**: Compare two systems/modifications and calculate speedup
6. **Pipeline Diagram Analysis**: Given pipeline timing diagram, identify hazards or calculate CPI
7. **Design Trade-off Questions**: Given constraints, choose optimal design or calculate impact of changes

## Recommendations for Exam Preparation
1. **Master the Formulas**: Know all performance, power, energy, and cost formulas cold
2. **Practice Machine Code Translation**: Be fluent in converting between hex and assembly for common instruction types
3. **Work Pipeline Problems**: Practice identifying hazards and calculating stalls in various instruction sequences
4. **Review IEEE 754**: Be able to convert between hex, binary, and decimal floating-point representations
5. **Understand Trade-offs**: Know how changes in clock rate, CPI, instruction count affect overall performance
6. **Unit Conversion Drill**: Practice converting between ns, μs, ms, s; Hz, kHz, MHz, GHz; bits, bytes, KB, MB, GB
7. **Check Reasonableness**: Always verify answers make sense (e.g., CPI shouldn't be <1 for base ISA, negative cycles impossible, etc.)