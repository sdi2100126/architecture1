# Exam Problem Taxonomy
## Computer Architecture Course (NKUA DIT)

Categorization by EXAM QUESTION TYPE with solution methodologies

## 1. CPU Execution Time Problem
**How to Recognize**: Given instruction count (or parameters to calculate it), CPI (or parameters to calculate it), and clock frequency, calculate execution time or solve for missing variable.

**Required Knowledge**:
- CPU Time = Instruction Count × CPI × Clock Cycle Time
- Clock Cycle Time = 1 / Clock Frequency
- CPI = Weighted average of CPI by instruction type
- Instruction Count may be given directly or calculated from program characteristics

**Exact Solution Procedure**:
1. Identify what is given and what needs to be found
2. Calculate Instruction Count if not given (may be provided or derived from loops, etc.)
3. Calculate CPI if not given (weighted average: CPI = Σ(CPI_i × Percentage_i))
4. Calculate Clock Cycle Time = 1 / Clock Frequency
5. Apply formula: Execution Time = IC × CPI × T
6. Solve for missing variable if needed using algebraic manipulation

**Formula(s)**:
- T_execution = IC × CPI × T_clock
- T_clock = 1 / f
- CPI = Σ(CPI_type_i × Fraction_i)
- MIPS = IC / (T_execution × 10^6)

**Units**:
- Time: seconds (s)
- Frequency: Hz (cycles/second)
- CPI: cycles/instruction (dimensionless ratio)
- Instruction Count: instructions (dimensionless count)

**Typical Traps**:
- Forgetting to convert GHz to Hz (× 10^9)
- Using frequency directly instead of period (forgetting to invert)
- Incorrectly calculating weighted average CPI
- Mixing up instruction count vs. instruction percentages
- Not checking if answer is reasonable (negative time, impossibly large/small values)

**Example Examination Questions**:
- 2021 Part 1 Q1: "2.5 GHz. 40% ( ) - CPI 3. 45% CPI 1. CPI 2. ; . (1) 10%, (2) CPI 2.5. (3) CPI 1.5. (4) CPI 0.5."
- 2021 Part 2 Q6: "gcc SPEC2006 1000 sec 1/3 nsec. 4000 x 10^9. 4 GHz. ... CPI gcc 15% ;"
- 2024 Solutions: Various execution time calculations

## 2. Average CPI Problem
**How to Recognize**: Given instruction mix percentages and CPI values for each instruction type, calculate overall CPI. May also be presented as solving for unknown CPI given overall CPI and other values.

**Required Knowledge**:
- Weighted average calculation
- Instruction categories: integer, floating-point, load/store, branch, etc.
- Typical CPI values for different instruction categories in various implementations

**Exact Solution Procedure**:
1. List all instruction types with their CPI values and frequency percentages
2. Convert percentages to fractions (divide by 100)
3. Multiply each CPI by its fraction
4. Sum all products to get overall CPI
5. If solving for unknown: rearrange equation and isolate unknown CPI

**Formula(s)**:
- CPI_overall = Σ(CPI_i × f_i) where f_i is fraction of instruction i

**Units**: CPI is dimensionless (cycles per instruction)

**Typical Traps**:
- Forgetting to convert percentages to fractions
- Using percentages directly in calculation (would give result 100× too large)
- Missing an instruction category in the sum
- Arithmetic errors in weighted average
- Confusing which CPI value goes with which instruction type

**Example Examination Questions**:
- 2021 Part 1 Q1: Implicit in execution time calculation
- 2021 Part 2 Q4: SPEC ratio calculations involving CPI
- 2021 On-site Q2: SPEC calculations
- 2024 Solutions: CPI calculation problems

## 3. IPS (Instructions Per Second) Problem
**How to Recognize**: Given instruction count and execution time, or given clock frequency and CPI, calculate millions of instructions per second (MIPS).

**Required Knowledge**:
- IPS = Instruction Count / Execution Time
- MIPS = IPS / 10^6
- Also: MIPS = Clock Frequency / (CPI × 10^6)

**Exact Solution Procedure**:
1. Determine if given IC and time, or frequency and CPI
2. If given IC and time: IPS = IC / Time, then MIPS = IPS / 10^6
3. If given frequency and CPI: MIPS = f / (CPI × 10^6)
4. Ensure proper unit conversions (Hz to MHz, etc.)

**Formula(s)**:
- MIPS = IC / (Execution Time × 10^6)
- MIPS = f / (CPI × 10^6)

**Units**:
- MIPS: millions of instructions per second
- f: Hz
- CPI: cycles/instruction

**Typical Traps**:
- Forgetting to divide by 10^6 to get MIPS from IPS
- Confusing MIPS with IPS (off by factor of 10^6)
- Using GHz directly without converting to Hz
- Inverting the formula incorrectly

**Example Examination Questions**:
- 2021 Part 2 Q5: MIPS rating calculation
- 2021 On-site Q5: MIPS calculations
- 2024 Solutions: MIPS problems

## 4. Speedup Problem
**How to Recognize**: Given performance metrics before and after an improvement, or given parameters to calculate execution time in two scenarios, calculate speedup ratio.

**Required Knowledge**:
- Speedup = Performance_after / Performance_before
- OR Speedup = Time_before / Time_after (since performance ∝ 1/time)
- May involve Amdahl's Law for parallel enhancement
- Understanding of what constitutes "performance" (typically instructions per second or execution time)

**Exact Solution Procedure**:
1. Calculate execution time for original scenario (T_old)
2. Calculate execution time for improved scenario (T_new)
3. Apply Speedup = T_old / T_new
4. For Amdahl's Law: Speedup = 1 / [(1 - f) + f/k] where f = fraction enhanced, k = speedup of enhanced part

**Formula(s)**:
- Speedup = T_old / T_new
- Speedup = MIPS_new / MIPS_old
- Amdahl's Law: Speedup = 1 / [(1 - f) + f/k]

**Units**: Speedup is dimensionless ratio

**Typical Traps**:
- Using T_new / T_old instead of T_old / T_new (gets fraction instead of multiplier)
- Misidentifying what is being enhanced in Amdahl's Law problems
- Forgetting that speedup > 1 indicates improvement
- Incorrectly calculating the fraction enhanced (f)

**Example Examination Questions**:
- 2021 Part 2 Q8: Speedup calculation with pipeline improvements
- 2021 On-site Q8: Various speedup problems
- 2024 Solutions: Speedup calculations
- 2021 Part 2 Q9: Pipeline speedup with stalls

## 5. SPEC Ratio Problem
**How to Recognize**: Given SPEC ratios, execution times, or reference times, calculate missing values related to SPEC benchmark performance.

**Required Knowledge**:
- SPEC Ratio = Reference Time / Execution Time
- Reference machine is typically a Sun SPARCstation 10/20 with SPECint = SPECfp = 1
- Higher SPEC ratio indicates better performance

**Exact Solution Procedure**:
1. Identify if given SPEC ratio and one time, solve for other
2. If given execution time and reference time, calculate ratio
3. If comparing two systems, ratio of SPEC ratios gives relative performance
4. May need to combine with CPU time formula to find missing parameters

**Formula(s)**:
- SPEC_ratio = T_ref / T_exe
- T_exe = T_ref / SPEC_ratio
- For comparing systems A and B: (SPEC_A / SPEC_B) = T_B_exe / T_A_exe

**Units**: SPEC ratio is dimensionless

**Typical Traps**:
- Inverting the ratio (getting T_exe/T_ref instead of T_ref/T_exe)
- Confusing SPECint with SPECfp when both are given
- Not recognizing that SPEC ratio is inversely proportional to execution time
- Forgetting to use proper reference times if not using standard SPEC reference

**Example Examination Questions**:
- 2021 On-site Q2: "SPEC (SPECratios) SPEC 3.38. SPEC 2.82, 4.65, 3.89, . 1.8 GHz, CPI 0.42, 10 sec, ;"
- 2021 Part 1 Q? : SPEC calculations implied
- 2024 Solutions: SPEC ratio problems

## 6. IEEE 754 Spacing Problem
**How to Recognize**: Given a number in IEEE 754 format or asked about representable numbers around a value, calculate the gap between consecutive floating-point numbers (spacing) at a certain magnitude.

**Required Knowledge**:
- IEEE 754 single-precision: 1 sign, 8 exponent, 23 fraction bits
- Normal numbers: value = (-1)^s × (1 + f) × 2^(e-127) where f is fraction
- Spacing between numbers at exponent e: 2^(e-127-23) = 2^(e-150)
- For numbers in range [2^e, 2^(e+1)), spacing is constant = 2^(e-23)
- Special handling for denormal numbers and powers of two boundaries

**Exact Solution Procedure**:
1. Determine the exponent range of the number
2. For normal numbers: spacing = 2^(exponent - 127 - 23) = 2^(exponent - 150)
3. For denormal numbers: spacing = 2^(-126 - 23) = 2^-149 (smallest positive denormal)
4. At exact powers of two, be careful about which side of the boundary you're on
5. May need to convert between decimal, binary, and hex representations

**Formula(s)**:
- For normal number with exponent E: spacing = 2^(E-150)
- Where E = actual exponent (not the biased exponent field value)
- Biased exponent = E + 127
- Spacing at value 2^E = 2^(E-23)

**Units**: Spacing is in the same units as the represented number (absolute difference)

**Typical Traps**:
- Confusing biased exponent field value with actual exponent
- Forgetting to subtract 127 from biased exponent to get actual exponent
- Incorrectly calculating the fraction bits contribution
- Not handling the implicit leading 1 for normal numbers
- Mishandling denormal numbers and subnormal range
- Off-by-one errors at power-of-two boundaries

**Example Examination Questions**:
- 2021 Part 1 Q3: Bit manipulation that relates to floating-point concepts
- 2021 Part 2 Q5: Floating point problems
- 2021 On-site Q5: IEEE 754 conversion/spacing
- 2024 Solutions: IEEE 754 spacing problems

## 7. Machine-code Decoding Problem
**How to Recognize**: Given a hexadecimal or binary instruction encoding, identify the corresponding assembly instruction, operation, or operands. Reverse: given assembly, produce machine code.

**Required Knowledge**:
- RISC-V instruction formats and bit field layouts
- Opcode map for major instruction types
- funct3 and funct7 values for specific operations
- Register numbering conventions (x0-x31)
- Immediate encoding and sign extension rules
- Little-endian byte ordering when examining memory

**Exact Solution Procedure**:
1. Convert hex to binary if needed
2. Extract opcode bits [6:0] (LSB 7 bits)
3. Based on opcode, determine instruction format (R, I, S, B, U, J)
4. Extract relevant fields according to format:
   - R-type: [31:25] funct7, [24:20] rs2, [19:15] rs1, [14:12] funct3, [11:7] rd, [6:0] opcode
   - I-type: [31:20] imm, [19:15] rs2, [14:12] funct3, [11:7] rd, [6:0] opcode
   - S-type: [31:25] imm[11:5], [24:20] rs2, [19:15] rs1, [14:12] funct3, [11:7] rd, [6:0] opcode
   - B-type: [31] imm[12], [30:25] imm[10:5], [24:20] rs2, [19:15] rs1, [14:12] funct3, [11:7] imm[4:0], [6:0] opcode
   - U-type: [31:12] imm, [11:7] rd, [6:0] opcode
   - J-type: [31] imm[20], [30:21] imm[10:1], [20] imm[11], [19:12] imm[19:12], [11:7] rd, [6:0] opcode
5. Extract register numbers and immediate values
6. Sign-extend immediates where required (I, S, B, J types)
7. Look up opcode/funct3/funct7 to determine exact instruction
8. Format as assembly instruction with operands

**Formula(s)**:
- Immediate value extraction and sign extension per type
- Register number = binary value of 5-bit field

**Units**: Machine code is 32-bit binary number, typically represented as 8-digit hexadecimal

**Typical Traps**:
- Mixing up bit field positions (especially for S-type and B-type immediates)
- Forgetting sign extension for immediates (getting large positive instead of negative or vice versa)
- Confusing funct3 and funct7 values for similar operations
- Not checking for valid register numbers (should be 0-31)
- Little-endian confusion when reading from memory dumps
- Missingopcode/funct combinations that don't correspond to valid instructions

**Example Examination Questions**:
- 2021 Part 1 Q4: "0x0031c2b3 0xffa28293. x5 (t0) ;" - decode to find instructions
- 2021 Part 2 Q8: Machine code identification
- 2021 On-site Q8: Register value from memory dump (indirect decoding)
- 2024 Solutions: Machine code encoding/decoding

## 8. Assembly Register Tracing Problem
**How to Recognize**: Given a sequence of assembly instructions, determine the final value in a register or memory location, or trace through loop execution.

**Required Knowledge**:
- RISC-V instruction semantics
- Register naming and usage conventions
- Immediate values, addressing modes
- Branch and jump logic
- Loop constructs in assembly
- Memory load/store operations
- Stack management for function calls

**Exact Solution Procedure**:
1. Initialize register values as given (often x0=0, others may have initial values)
2. Execute instructions sequentially, updating register/memory state
3. For loops: track iteration count and when exit condition is met
4. For branches: evaluate condition and update PC accordingly
5. For jumps: set PC to target address
6. For loads/stores: update memory or register as appropriate
7. Continue until halt condition (ecall with a7=10 for exit, or infinite loop detection)
8. Report requested register or memory value

**Formula(s)**: None specific - involves logical simulation of instruction effects

**Units**: Register values are integers (typically 32-bit), memory values depend on data type

**Typical Traps**:
- Forgetting that x0 is hardwired to zero and cannot be changed
- Incorrect branch condition evaluation (signed vs unsigned comparisons)
- Miscounting loop iterations
- Not updating PC correctly for branches and jumps
- Confusing load/store directions (reg←mem vs mem←reg)
- Missing side effects of instructions (e.g., jal stores return address in rd)
- Not handling immediate sign extension correctly
- Stack overflow/underflow in function call tracing

**Example Examination Questions**:
- 2021 Part 1 Q3: Register manipulation with shifts and adds
- 2021 Part 2 Q1: Register initialization and manipulation
- 2021 On-site Q1: MIPS register values
- 2024 Solutions: Assembly tracing problems

## 9. Pipeline Stall Problem
**How to Recognize**: Given a pipeline diagram, instruction sequence, or hazard description, calculate number of stall cycles or resulting CPI.

**Required Knowledge**:
- 5-stage pipeline: IF, ID, EX, MEM, WB
- Hazard types: data (RAW), control (branch), structural
- Forwarding/bypassing mechanisms
- Stall insertion for hazard resolution
- Branch prediction and penalty calculation

**Exact Solution Procedure**:
1. Identify instruction sequence and dependencies
2. For each instruction, determine if it depends on previous unfinished instructions
3. Check if forwarding can resolve the dependency (EX→EX, EX→MEM, MEM→MEM paths)
4. If forwarding cannot resolve, insert stalls (bubbles) in pipeline
5. For control hazards: determine if branch is taken/not taken, predict outcome
6. Calculate total stall cycles and CPI = 1 + (total stalls / instruction count)
7. Alternative: draw pipeline timing diagram and count idle slots

**Formula(s)**:
- Ideal CPI = 1 (perfect pipeline with no hazards)
- Actual CPI = 1 + (Average Stalls per Instruction)
- Speedup = Ideal Pipeline Time / Actual Pipeline Time
- Branch stall penalty = typically 1-2 cycles depending on prediction timing

**Units**: Stalls are measured in clock cycles (dimensionless count)

**Typical Traps**:
- Forgetting that forwarding can resolve many data hazards
- Misidentifying when forwarding is not possible (e.g., load-use hazard requires stall)
- Incorrect branch prediction assumptions
- Not counting structural hazards (resource conflicts)
- Miscounting stall cycles in pipeline diagram
- Confusing latency (time for one instruction) with throughput (instructions per cycle)

**Example Examination Questions**:
- 2021 Part 2 Q9: Pipeline timing with ALU=90psec, etc.
- 2021 On-site Q6: SPEC and pipeline performance
- 2024 Solutions: Pipeline stall calculation problems

## 10. Pipeline Timing Problem
**How to Recognize**: Given functional unit latencies in a pipelined datapath, calculate clock cycle time, throughput, or execution time.

**Required Knowledge**:
- Pipelined clock cycle time = maximum latency of any pipeline stage
- Stage latencies determined by slowest functional unit in that stage
- Buffer/register delay between stages usually negligible or included
- Throughput = 1 / clock cycle time (instructions per second under ideal conditions)
- Actual throughput affected by stalls

**Exact Solution Procedure**:
1. Identify functional units assigned to each pipeline stage (IF, ID, EX, MEM, WB)
2. Determine latency of each functional unit in each stage
3. Clock cycle time = maximum stage latency
4. Ideal instruction throughput = 1 / clock cycle time
5. To find execution time: Time = (Number of Instructions + Pipeline Depth - 1) × Clock Cycle Time + Stall Time
6. Alternatively: Time = Instruction Count × Actual CPI × Clock Cycle Time

**Formula(s)**:
- T_clock = max(T_IF, T_ID, T_EX, T_MEM, T_WB)
- Ideal CPI = 1
- Time_ideal = (IC + 4) × T_clock  (for 5-stage pipeline)
- Actual CPI = 1 + stall frequency
- Time_actual = IC × Actual CPI × T_clock

**Units**:
- Time: seconds (s)
- Frequency: Hz = 1/s
- Latency/time: seconds (s)
- CPI: cycles/instruction

**Typical Traps**:
- Forgetting pipeline fill and drain overhead (IC + k - 1 formula)
- Using wrong number of pipeline stages (should be 5 for classic RISC pipeline)
- Not identifying which functional unit belongs to which stage
- Forgetting that stalls increase CPI above the ideal value of 1
- Confusing clock frequency with clock period

**Example Examination Questions**:
- 2021 Part 2 Q9: "ALU=90 psec, =80 psec. load ;" - pipeline timing
- 2021 On-site Q9: Pipeline timing problems
- 2024 Solutions: Pipeline timing problems

## 11. Critical-path Problem
**How to Recognize**: Given a datapath diagram or component delays, identify the longest path (critical path) that determines minimum clock cycle time.

**Required Knowledge**:
- Understanding of datapath components and their interconnections
- Ability to trace paths from input to output through combinational logic
- Knowledge that clock cycle time must be ≥ longest propagation delay through any combinational path
- Familiarity with single-cycle and multi-cycle datapath structures

**Exact Solution Procedure**:
1. Identify all possible paths from instruction fetch/register read to write-back/PC update
2. For each path, sum the propagation delays of all components along the path
3. The path with the maximum total delay is the critical path
4. Minimum clock cycle time = critical path delay
5. For multi-cycle: critical path determines stage timing, but different instructions may have different paths

**Formula(s)**:
- Path Delay = Σ(component_delay_i)
- T_clock_min = max(all_path_delays)

**Units**: Time (seconds, typically nanoseconds or picoseconds)

**Typical Traps**:
- Missing a path (especially feedback paths or less obvious routes)
- Forgetting to include register setup/hold times or mux delays
- Incorrectly assuming all paths are of equal complexity
- Not recognizing that different instructions activate different datapath paths
- Confusing critical path with average path delay

**Example Examination Questions**:
- 2021 Part 2 Q11: "RISC-V P3 ;" - critical path analysis for single-cycle datapath
- 2021 On-site Q11: Critical path problems
- 2024 Solutions: Critical path analysis

## 12. Single-cycle vs Multicycle Problem
**How to Recognize**: Given functional unit delays, compare clock cycle time, CPI, and execution time between single-cycle and multi-cycle implementations.

**Required Knowledge**:
- Single-cycle: one clock cycle per instruction, long cycle time
- Multi-cycle: multiple clock cycles per instruction, shorter cycle time
- Trade-off between cycle time and CPI
- Knowing typical cycle counts for different instruction types in multi-cycle

**Exact Solution Procedure**:
1. For single-cycle:
   - Clock period = max(delay over all possible instruction paths)
   - CPI = 1 for all instructions
   - Time = IC × T_clock
2. For multi-cycle:
   - Determine cycle time = max(latency of any single functional unit/stage)
   - Assign cycle counts to instruction types (e.g., load=5, store=4, ALU=3, branch=3)
   - Calculate overall CPI = Σ(fraction_i × cycles_i)
   - Time = IC × CPI × T_clock
3. Compare execution times or throughputs

**Formula(s)**:
- Single-cycle: T_clock = max(path_delays), CPI = 1
- Multi-cycle: T_clock = max(unit_delays), CPI = Σ(fraction_i × cycles_i)
- Speedup_multi_vs_single = Time_single / Time_multi

**Units**: Standard time, frequency, CPI units

**Typical Traps**:
- Using wrong cycle counts for instruction types in multi-cycle model
- Forgetting that single-cycle CPI is always 1 (by definition)
- Miscalculating the maximum path delay for single-cycle
- Not accounting for different instruction mixes when comparing
- Forgetting to include necessary overhead in cycle time calculations

**Example Examination Questions**:
- 2021 Part 2 Q10: Single-cycle vs multi-cycle timing
- 2021 On-site Q10: Datapath timing comparison
- 2024 Solutions: Single-cycle vs multi-cycle problems

## 13. Power/Energy Comparison Problem
**How to Recognize**: Given capacitance, voltage, frequency, activity factor for different components or scenarios, calculate power consumption or energy per task.

**Required Knowledge**:
- Dynamic power equation: P = α × C × V² × f
- Static power (often given or assumed constant in problems)
- Energy = Power × Time
- May need to calculate total system power from components
- Energy per instruction or per task frequently requested

**Exact Solution Procedure**:
1. Identify all power-consuming components and their parameters
2. For each component: P_dynamic = α × C × V² × f
3. Add static power if significant: P_total = P_dynamic + P_static
4. For total system: sum power of all components
5. To find energy: E = P_total × T
6. For energy per instruction: divide total energy by instruction count
7. May need to solve for missing variable given power/energy constraint

**Formula(s)**:
- P_dynamic = α × C × V² × f
- P_total = P_dynamic + P_static
- E = P × t
- Energy per instruction = E / IC

**Units**:
- Power: Watts (W)
- Capacitance: Farads (F) - often pF in problems
- Voltage: Volts (V)
- Frequency: Hz
- Energy: Joules (J)
- Time: seconds (s)

**Typical Traps**:
- Forgetting to square the voltage (V² term)
- Using peak vs. average values incorrectly
- Not accounting for activity factor (α) - often forgotten or assumed 1
- Unit conversion errors (pF to F, ns to s, etc.)
- Confusing power and energy calculations
- Neglecting static power when it's significant
- Incorrectly allocating power to different components

**Example Examination Questions**:
- 2021 Part 2 Q3: Power calculation problem
- 2021 On-site Q3: Power and energy calculations
- 2024 Solutions: Power/energy problems

## 14. Cost Analysis Problem
**How to Recognize**: Given die size, wafer size, defect rate, yield, calculate cost per chip or similar manufacturing economics.

**Required Knowledge**:
- Basic yield modeling (often simplified)
- Dies per wafer calculation (area-based)
- Good dies per wafer = Dies per wafer × Yield
- Cost per die = Wafer cost / Good dies per wafer
- May include testing, packaging, and other costs

**Exact Solution Procedure**:
1. Calculate die area (usually given or derivable)
2. Calculate dies per wafer ≈ π × (wafer_radius)^2 / die_area
3. Apply yield to get good dies per wafer
4. Calculate cost per good die = wafer_cost / good_dies_per_wafers
5. Add testing/packaging costs if required
6. May need to solve for missing variable given cost constraint

**Formula(s)**:
- Dies per wafer ≈ (π × W^2) / A_die  (W = wafer radius, A_die = die area)
- Good dies = Dies per wafer × Yield
- Cost per die = Wafer cost / Good dies
- May use more complex yield models: Yield = 1 / (1 + (Defects per unit area × A_die)^n)

**Units**: 
- Area: mm² or cm²
- Cost: currency units (dollars, euros, etc.)
- Dies per wafer: dimensionless count
- Yield: fraction or percentage

**Typical Traps**:
- Using wafer diameter instead of radius in area calculation
- Forgetting the π in circular area calculation
- Mishandling yield percentages (using 85 as 85 instead of 0.85)
- Not accounting for wafer edge loss in dies per wafer calculation
- Confusing defect rate with yield
- Overly complex yield models when simple linear model suffices for problems

**Example Examination Questions**:
- 2021 Part 1 Q7: Cost calculation problem
- 2021 On-site Q7: Cost analysis
- 2024 Solutions: Cost problems

## 15. Instruction Replacement Problem
**How to Recognize**: Given a baseline CPI expression with a parameter representing frequency of some instruction type, solve for that parameter given a target CPI.

**Required Knowledge**:
- Understanding how instruction mix affects overall CPI
- Ability to set up and solve linear equations
- Knowledge that replacing instructions changes both their frequency and CPI contribution

**Exact Solution Procedure**:
1. Write CPI expression as sum of (CPI_i × fraction_i) for all instruction types
2. Identify the variable representing frequency of replaceable instruction type
3. Express fraction of replacement instructions in terms of original fraction and replacement rate
4. Set up equation: Target CPI = New CPI expression
5. Solve linear equation for unknown frequency/replacement rate
6. Check that solution is between 0 and 1 (or 0% and 100%)

**Formula(s)**:
- CPI = Σ(CPI_i × f_i)
- When replacing fraction r of type X with type Y:
  - New f_X = f_X_original × (1 - r)
  - New f_Y = f_Y_original + f_X_original × r
  - New CPI = CPI_X × f_X_new + CPI_Y × f_Y_new + Σ(other terms)

**Units**: Fractions are dimensionless (or percentages)

**Typical Traps**:
- Incorrectly setting up the replacement equation
- Forgetting that replacing instructions affects both the removed and added types
- Not constraining solution to valid range [0,1]
- Algebraic errors in solving the linear equation
- Misidentifying which instruction type is being replaced

**Example Examination Questions**:
- 2021 Part 2 Q9: "P2* ; �� . . 2 sec;" - instruction replacement to meet timing target
- 2021 On-site Q9: Instruction replacement problems
- 2024 Solutions: Instruction replacement/modification problems

## Summary of Problem Types by Frequency
**HIGH Frequency (Master These)**:
1. CPU Execution Time Problem
2. Average CPI Problem  
3. Machine-code Decoding Problem
4. Pipeline Stall Problem
5. Pipeline Timing Problem

**MEDIUM Frequency (Important)**:
6. IPS (MIPS/MFLOPS) Problem
7. Speedup Problem
8. SPEC Ratio Problem
9. IEEE 754 Spacing Problem
10. Assembly Register Tracing Problem
11. Power/Energy Comparison Problem
12. Critical-path Problem
13. Single-cycle vs Multicycle Problem

**LOWER Frequency (Be Familiar With)**:
14. Cost Analysis Problem
15. Instruction Replacement Problem

This taxonomy should help focus study efforts on the most frequently appearing problem types while ensuring coverage of all material that could appear on the exam.