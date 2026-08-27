# Master Knowledge Map
## Computer Architecture Course (NKUA DIT)

Structured map connecting: Topics → Concepts → Formulas → Problem Types → Past Exam Questions

This map shows how knowledge elements interconnect and support each other, enabling effective problem solving.

## 1. Performance Fundamentals

### Topic: CPU Execution Time and Performance Metrics
**Concepts**:
- Instruction Count (IC)
- Cycles Per Instruction (CPI)
- Clock Frequency (f) and Clock Period (T)
- Million Instructions Per Second (MIPS)
- Million Floating Point Operations Per Second (MFLOPS)
- Speedup and Amdahl's Law
- Performance per Watt
- Energy per Instruction

**Formulas**:
- T = IC × CPI / f
- CPI = Σ(CPI_i × %_i) / 100
- MIPS = f / (CPI × 10^6)
- MIPS = IC / (T × 10^6)
- MFLOPS = FPOP / (T × 10^6)
- Speedup = T_old / T_new
- Amdahl's Law: Speedup = 1 / [(1-f) + f/k]
- Energy per Instruction = (P × T) / IC
- P_dynamic = α × C × V² × f

**Problem Types**:
- CPU Execution Time Problem
- Average CPI Problem
- IPS (MIPS/MFLOPS) Problem
- Speedup Problem
- Power/Energy Comparison Problem
- Instruction Replacement Problem

**Past Exam Questions**:
- 2021 Part 1 Q1: Execution time calculation with instruction mix (40% int CPI=1, 45% ld/st CPI=2, 15% branch CPI=3 @ 2.5 GHz)
- 2021 Part 2 Q6: MIPS rating calculation (gcc SPEC2006 example)
- 2021 Part 2 Q3: Power consumption calculation
- 2021 On-site Q2: SPEC ratio calculations
- 2021 On-site Q3: Power and energy calculations
- 2021 Part 2 Q9: Instruction replacement to meet timing target
- 2024 Solutions: Multiple execution time, power, and MIPS problems

### Supporting Knowledge:
- Unit conversions (GHz↔Hz, ns↔s, pF↔F)
- Weighted average calculation
- Estimation and plausibility checking

## 2. Instruction Set Architecture

### Topic: RISC-V ISA and Assembly Language
**Concepts**:
- Instruction Formats (R, I, S, B, U, J types)
- Register Naming (x0-x31: zero, ra, sp, gp, tp, t0-t6, s0-s11, a0-a7)
- Opcode and Function Fields
- Immediate Values and Sign Extension
- Memory Addressing Modes
- Control Flow Instructions (branches, jumps)
- System Calls (ecall)
- Pseudoinstructions
- Data Transfer Instructions (load/store)
- Arithmetic and Logical Operations

**Formulas/Procedures**:
- Instruction Format Bit Extraction:
  - R-type: [31:25]funct7, [24:20]rs2, [19:15]rs1, [14:12]funct3, [11:7]rd, [6:0]opcode
  - I-type: [31:20]imm, [19:15]rs2, [14:12]funct3, [11:7]rd, [6:0]opcode
  - S-type: [31:25]imm[11:5], [24:20]rs2, [19:15]rs1, [14:12]funct3, [11:7]imm[4:0], [6:0]opcode
  - B-type: [31]imm[12], [30:25]imm[10:5], [24:20]rs2, [19:15]rs1, [14:12]funct3, [11:7]imm[4:0], [6:0]opcode
  - U-type: [31:12]imm, [11:7]rd, [6:0]opcode
  - J-type: [31]imm[20], [30:21]imm[10:1], [20]imm[11], [19:12]imm[19:12], [11:7]rd, [6:0]opcode
- Immediate Sign Extension: Copy MSB to fill upper bits
- Target Address Calculation: BT = PC+4 + sign_extended(offset)

**Problem Types**:
- Machine-code Decoding Problem
- Assembly Register Tracing Problem
- Instruction Replacement Problem

**Past Exam Questions**:
- 2021 Part 1 Q4: Decoding 0x0031c2b3 and 0xffa28293 to find instructions
- 2021 Part 1 Q3: Register manipulation (adds, shifts)
- 2021 Part 2 Q1: Register initialization and arithmetic chain
- 2021 Part 2 Q8: Machine code identification from hex
- 2021 On-site Q8: Determining register values from memory dump
- 2021 On-site Q1: MIPS register values after code execution
- 2024 Solutions: Assembly tracing and encoding/decoding problems

### Supporting Knowledge:
- Two's complement representation
- Hexadecimal/binary conversion
- Little-endian byte ordering
- ASCII character codes

## 3. Pipelining

### Topic: Pipeline Design and Hazards
**Concepts**:
- 5-Stage Pipeline: IF, ID, EX, MEM, WB
- Ideal Pipeline Performance (CPI=1)
- Pipeline Hazards:
  - Data Hazards (RAW, WAR, WAW)
  - Control Hazards (Branch Hazards)
  - Structural Hazards
- Hazard Resolution Techniques:
  - Forwarding/Bypassing
  - Stall Insertion (Bubbles)
  - Branch Prediction
- Pipeline Timing and Clock Cycle Determination
- Performance Impact of Hazards

**Formulas**:
- Ideal Pipeline Time: T_ideal = (IC + k - 1) × T_clock
- Actual CPI: CPI_pipe = 1 + (Stall_Cycles / IC)
- Speedup from Pipelining: Speedup = T_nonpipe / T_pipe
- Maximum Pipeline Speedup: k (number of stages)
- Stall Calculation: Sum of all hazard-induced stalls
- Branch Penalty: Typically 1-2 cycles depending on resolution timing

**Problem Types**:
- Pipeline Stall Problem
- Pipeline Timing Problem
- Single-cycle vs Multicycle Problem

**Past Exam Questions**:
- 2021 Part 2 Q9: Pipeline timing with ALU=90psec, etc. given
- 2021 On-site Q6: SPEC ratios and pipeline performance analysis
- 2021 Part 2 Q10: Single-cycle vs multi-cycle datapath timing
- 2021 On-site Q10: Datapath timing comparison
- 2021 Part 2 Q9: Instruction replacement (related to pipeline timing)
- 2024 Solutions: Pipeline stall, timing, and single-cycle vs multi-cycle problems

### Supporting Knowledge:
- Logical gap analysis in instruction sequences
- Forwarding path identification (EX→EX, EX→MEM, MEM→MEM)
- Branch condition evaluation (signed vs unsigned)
- Pipeline diagram construction and interpretation

## 4. Floating Point and Number Representation

### Topic: IEEE 754 Floating Point Standard
**Concepts**:
- Single-Precision Format: 1 sign bit, 8 exponent bits, 23 fraction bits
- Normal Numbers: (-1)^s × (1 + f) × 2^(e-127)
- Denormalized Numbers: (-1)^s × (0 + f) × 2^(-126)
- Special Values: ±0, ±∞, NaN
- Floating Point Spacing Between Representable Numbers
- Rounding Modes (though less emphasized in problems)
- Conversion Between Hex, Binary, and Decimal Representations

**Formulas**:
- Value = (-1)^s × (1 + f) × 2^(e-127)  [for normal numbers: 0 < e < 255]
- Value = (-1)^s × (0 + f) × 2^(-126)   [for denormal numbers: e = 0, f ≠ 0]
- Value = 0                              [for zero: e = 0, f = 0]
- Value = (-1)^s × ∞                    [for infinity: e = 255, f = 0]
- Value = NaN                            [for NaN: e = 255, f ≠ 0]
- Spacing = 2^(E-23)  [for value ≈ 2^E, where E = actual exponent]
- Spacing = 2^(e-150) [equivalent form using biased exponent field e]

**Problem Types**:
- IEEE 754 Spacing Problem

**Past Exam Questions**:
- 2021 Part 1 Q3: Bit manipulation problem (related to FP concepts)
- 2021 Part 2 Q5: Floating point problems
- 2021 On-site Q5: IEEE 754 conversion/spacing problems
- 2024 Solutions: IEEE 754 conversion problems

### Supporting Knowledge:
- Binary fraction to decimal conversion
- Hexadecimal to binary conversion (4 bits per hex digit)
- Exponent bias concept (127 for single-precision)
- Special case handling

## 5. Memory Hierarchy

### Topic: Cache and Memory Performance
**Concepts**:
- Hit Time, Miss Rate, Miss Penalty
- Average Memory Access Time (AMAT)
- Hit Rate and Miss Rate Relationship
- Multi-Level Cache Hierarchy (L1, L2, L3, Main Memory)
- Cache Organization (block size, associativity, replacement policies)
- Write Strategies (write-through vs write-back)
- Virtual Memory and TLB (Translation Lookaside Buffer)

**Formulas**:
- AMAT = Hit_time + Miss_rate × Miss_penalty
- Miss_Rate = 1 - Hit_Rate
- For two-level cache: AMAT = Hit_time_L1 + MR_L1 × (Hit_time_L2 + MR_L2 × Miss_penalty_to_mem)
- Memory Address Bits: Address_Bits = ceil(log2(Memory_Size))

**Problem Types**:
- (Less frequently appearing as explicit numerical problems, but foundational)

**Past Exam Questions**:
- Less explicit in recent exams but foundational for understanding
- May appear in conceptual questions or as part of larger problems
- 2024 Solutions: Possibly included in some problems

### Supporting Knowledge:
- Powers of two for memory sizing
- Percentage calculations
- Hierarchical averaging concepts

## 6. Cost and Manufacturing

### Topic: Chip Manufacturing Economics
**Concepts**:
- Dies Per Wafer Calculation
- Yield Modeling
- Cost Per Die
- Cost-Performance Analysis
- Defect Density Impact

**Formulas**:
- Dies Per Wafer ≈ π × (Wafer_Radius)^2 / Die_Area
- Good Dies Per Wafer = Dies Per Wafer × Yield
- Cost Per Die = Wafer_Cost / Good_Dies_Per_Wafer
- Simple Yield Model: Yield = 1 - (Defect_Rate × Die_Area) [linear approximation]
- Cost Performance = Performance / Cost

**Problem Types**:
- Cost Analysis Problem

**Past Exam Questions**:
- 2021 Part 1 Q7: Cost calculation problem
- 2021 On-site Q7: Cost analysis
- 2024 Solutions: Cost problems

### Supporting Knowledge:
- Area of circles (πr²)
- Percentage calculations
- Ratio and proportion reasoning

## 7. Power and Energy

### Topic: Power Consumption and Energy Efficiency
**Concepts**:
- Dynamic Power Consumption
- Static Power (Leakage) Power
- Total Power Consumption
- Energy Consumption
- Energy Per Instruction
- Power Efficiency (Performance per Watt)
- Energy Efficiency (Performance per Joule)

**Formulas**:
- P_dynamic = α × C × V² × f
- P_static = I_leakage × V  [often given or estimated]
- P_total = P_dynamic + P_static
- E = P × T
- Energy per Instruction = E_total / IC
- Performance per Watt = (Operations/Second) / Watts
- Performance per Joule = (Operations) / Joules

**Problem Types**:
- Power/Energy Comparison Problem

**Past Exam Questions**:
- 2021 Part 2 Q3: Power calculation problem
- 2021 On-site Q3: Power and energy calculations
- 2024 Solutions: Power/energy problems

### Supporting Knowledge:
- Unit conversions (pF↔F, ns↔s, mV↔V)
- Understanding of capacitance, voltage, frequency relationships
- Activity factor (α) concept (0 ≤ α ≤ 1)

## 8. Single-cycle vs Multicycle Datapath

### Topic: Datapath Design Trade-offs
**Concepts**:
- Single-Cycle Datapath:
  - One clock cycle per instruction
  - Long clock period (determined by slowest instruction)
  - CPI = 1 for all instructions
  - Simple control but inefficient clock usage
- Multi-Cycle Datapath:
  - Multiple clock cycles per instruction
  - Shorter clock period (determined by slowest functional unit)
  - Variable CPI by instruction type
  - More complex control but better clock utilization
- Cycle Time Determination
- Instruction Cycle Counts (typical values)
- Performance Comparison Methodology

**Formulas**:
- Single-Cycle:
  - T_clock = max(delay_over_all_instruction_paths)
  - CPI = 1
  - Time = IC × T_clock
- Multi-Cycle:
  - T_clock = max(delay_of_any_functional_unit_or_stage)
  - CPI = Σ(fraction_i × cycles_i)
  - Time = IC × CPI × T_clock
- Speedup_multi_vs_single = Time_single / Time_multi

**Problem Types**:
- Single-cycle vs Multicycle Problem

**Past Exam Questions**:
- 2021 Part 2 Q10: Single-cycle vs multi-cycle timing calculation
- 2021 On-site Q10: Datapath timing comparison
- 2024 Solutions: Single-cycle vs multi-cycle problems

### Supporting Knowledge:
- Critical path analysis
- Functional unit delay characteristics
- Typical instruction cycle counts (load≈5, store≈4, ALU≈3-4, branch≈3)

## 9. Benchmarking

### Topic: SPEC Ratios and Performance Measurement
**Concepts**:
- SPEC (Standard Performance Evaluation Corporation) Benchmarks
- SPEC Ratio = Reference_Time / Execution_Time
- SPECint vs SPECfp
- Higher SPEC ratio = Better performance
- Using SPEC ratios to compare systems
- Limitations of synthetic benchmarks

**Formulas**:
- SPEC_ratio = T_ref / T_exe
- T_exe = T_ref / SPEC_ratio
- Relative Performance: (SPEC_A / SPEC_B) = T_B_exe / T_A_exe
- Often combined with: T_exe = IC × CPI / f

**Problem Types**:
- SPEC Ratio Problem

**Past Exam Questions**:
- 2021 On-site Q2: Explicit SPEC ratio problem (SPEC 3.38, etc.)
- 2021 Part 2 Q4: SPEC-related calculations (implied in some problems)
- 2024 Solutions: SPEC problems

### Supporting Knowledge:
- Division and ratio interpretation
- Higher SPEC = better performance (inverse relationship to time)
- Combining with execution time formula

## Knowledge Flow and Dependencies

### Foundational Dependencies:
1. **Number Systems** → Binary/Hex Conversion → Machine Code Decoding
2. **Algebra** → Formula Manipulation → All Problem Types
3. **Unit Analysis** → Unit Conversions → All Numerical Problems
4. **Logic and Conditionals** → Branch Evaluation → Assembly Tracing, Pipeline Hazards

### Topic Dependencies:
- **Performance Fundamentals** depend on: Unit Conversion, Algebra
- **ISA/Assembly** depend on: Number Systems, Logic
- **Pipelining** depend on: ISA/Assembly, Logic (hazard detection)
- **Floating Point** depend on: Number Systems, Algebra
- **Memory Hierarchy** depend on: Algebra, Ratios
- **Cost Analysis** depend on: Geometry, Algebra, Ratios
- **Power/Energy** depend on: Algebra, Unit Conversion
- **Datapath Comparison** depend on: Pipelining, ISA/Assembly
- **Benchmarking** depend on: Performance Fundamentals, Algebra

### Problem Type Dependencies:
- CPU Execution Time Problem → Performance Formulas + Unit Conversion
- Average CPI Problem → Weighted Average Concept
- Machine-code Decoding Problem → ISA Formats + Bit Extraction
- Assembly Register Tracing Problem → ISA Semantics + State Tracking
- Pipeline Stall Problem → Pipeline Concepts + Hazard Recognition
- Pipeline Timing Problem → Pipeline Stage Timing + Critical Path
- Single-cycle vs Multicycle Problem → Both Datapath Approaches + Timing
- IEEE 754 Spacing Problem → FP Format + Exponent Math
- Power/Energy Comparison Problem → Power Formulas + Unit Conversion
- SPEC Ratio Problem → Ratio Interpretation + Performance Formulas
- Cost Analysis Problem → Geometry Formulas + Yield Modeling
- Instruction Replacement Problem → Linear Algebra + CPI Concepts

## Study Pathways

### For Numerical Problem Strength:
1. Master Unit Conversions (seconds↔Hz, bytes↔bits, pF↔F)
2. Master Weighted Averages (CPI calculations)
3. Master Ratio Math (SPEC, hit/miss rates)
4. Practice Formula Derivation and Selection
5. Work Multi-Step Problems Combining Concepts

### For Conceptual Understanding:
1. Trace Instruction Execution Step by Step
2. Draw Pipeline Diagrams for Given Sequences
3. Convert Between IEEE 754 Representations
4. Analyze Trade-offs in Design Decisions
5. Explain Why Certain Approaches Work/Better

### For Exam Simulation:
1. Time Yourself on Problem Sets
2. Mix Problem Types to Build Cognitive Flexibility
3. Create Formula Sheets from Memory
4. Verify Answers Without Looking at Solutions
5. Explain Your Reasoning Out Loud or in Writing

## Verification of Completeness

This knowledge map covers all major topics identified in:
- Chapter files (0-4, A)
- RISC-V exercise files
- Exam solution files (2021 parts 1&2, on-site)
- Reference materials (RARS guide, RISC-V reference card)

All problem types identified in the exam analysis are connected to their underlying topics, concepts, and formulas. All formulas documented in the formulas file are connected to the topics and problem types where they apply.

To use this map effectively:
1. Identify what type of problem you're solving
2. Trace back to required concepts and formulas
3. Verify you know the supporting knowledge
4. Apply the problem-solving methodology
5. Check your answer for plausibility and units

This interconnected view supports deep understanding rather than rote memorization, enabling adaptation to novel problem variations.