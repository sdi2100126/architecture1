# Common Mistakes and Traps
## Computer Architecture Course (NKUA DIT)

Recurring errors identified from exercises, exams, and sample problems.

## 1. Unit Conversion Errors (HIGH FREQUENCY)

### 1.1 Frequency-Time Confusion
**Mistake**: Using frequency (GHz) directly instead of converting to period (seconds) or vice versa.
**Examples**:
- Using 2.5 GHz as 2.5 seconds instead of 0.4 nanoseconds
- Forgetting to convert GHz to Hz: 2.5 GHz = 2.5 × 10^9 Hz, not 2.5 Hz
**Detection**: Answer is off by factor of 10^9 or more
**Prevention**: Always write units explicitly and convert:
  - f_Hz = f_GHz × 10^9
  - T_seconds = 1 / f_Hz
  - T_nanoseconds = 10^9 / f_Hz

### 1.2 Time Scale Errors
**Mistake**: Confusing nanoseconds, microseconds, milliseconds, seconds.
**Examples**:
- Thinking 1 ns = 10^-6 s (it's 10^-9 s)
- Using 500 ns as 0.5 s instead of 0.5 μs
**Detection**: Answers unreasonably large or small (e.g., nanosecond-scale execution times for modern processors)
**Prevention**: Memorize:
  - 1 second = 10^3 ms = 10^6 μs = 10^9 ns = 10^12 ps
  - To go to smaller unit: multiply; to go to larger unit: divide

### 1.3 Capacitance Unit Errors
**Mistake**: Forgetting to convert pF to F in power calculations.
**Examples**:
- Using C = 100 pF as 100 F instead of 100 × 10^-12 F
**Detection**: Power values off by factor of 10^12
**Prevention**: Always convert capacitance to Farads:
  - C_F = C_pF × 10^-12
  - C_F = C_nF × 10^-9

### 1.4 Voltage Errors
**Mistake**: Using millivolts instead of volts, or forgetting to square voltage in power formula.
**Examples**:
- Using V = 1.0 V as 1.0 mV = 0.001 V
- Using V instead of V² in P = αCV²f
**Detection**: Power values off by factor of 10^3 or 10^6
**Prevention**: Write formula with units: P(W) = α × C(F) × V²(V²) × f(Hz)

## 2. Calculation Errors (HIGH FREQUENCY)

### 2.1 Weighted Average CPI Errors
**Mistake**: Incorrectly calculating weighted average CPI.
**Common Variants**:
- Using percentages directly instead of converting to fractions: CPI = Σ(CPI_i × Percent_i) [missing /100]
- Forgetting one instruction type in the sum
- Arithmetic errors in multiplication or addition
- Confusing which CPI belongs to which instruction type
**Examples**:
- Given 40% int (CPI=1), 45% load/store (CPI=2), 15% branch (CPI=3)
- Wrong: CPI = 0.4×1 + 0.45×2 + 0.15×3 = 0.4 + 0.9 + 0.45 = 1.75 [actually correct!]
- Wrong: CPI = 40×1 + 45×2 + 15×3 = 40 + 90 + 45 = 175 [forgot to divide by 100]
**Detection**: CPI values unreasonably high (>10 for typical mixes) or low (<0.5)
**Prevention**: 
- Always convert percentages to fractions: divide by 100
- Verify that Σ(fractions) = 1.0
- Estimate: CPI should be between min(CPI_i) and max(CPI_i)

### 2.2 Instruction Count Errors
**Mistake**: Confusing instruction count with instruction percentages or miscalculating IC from program structure.
**Examples**:
- Thinking a loop that runs 100 times with 5 instructions per iteration has IC = 100 (should be 500)
- Forgetting to count instructions inside loops properly
- Missing initialization or cleanup code outside loops
**Detection**: Execution times off by factor related to loop counts
**Prevention**: 
- Trace through code systematically: IC = Σ(instructions per iteration × iterations) + overhead
- For nested loops: multiply iteration counts
- Remember: straight-line code: count instructions literally

### 2.3 Speedup Calculation Direction
**Mistake**: Calculating speedup as T_new/T_old instead of T_old/T_new.
**Examples**:
- Old time = 10s, New time = 5s, Speedup = 5/10 = 0.5 [wrong!]
- Correct: Speedup = 10/5 = 2.0
**Detection**: Speedup < 1 when improvement was made, or >1 when performance degraded
**Prevention**: Remember: Speedup = Old/New = Performance_New/Performance_Old
- If time decreased, speedup > 1
- If time increased, speedup < 1 (degradation)

### 2.4 Amdahl's Law Errors
**Mistake**: Misidentifying the fraction 'f' or speedup 'k'.
**Common Variants**:
- Using fraction of total instructions instead of fraction of execution time
- Using k as the fraction improved instead of the speedup of improved part
- Forgetting that (1-f) is the unimproved fraction
**Examples**:
- "20% of instructions are improved 4x" → f = 0.20, k = 4
- Wrong: using f = 0.80 (unimproved fraction)
- Wrong: using k = 0.25 (1/4 instead of 4)
**Detection**: Speedup values that don't make sense (e.g., improving 20% of code 4x giving speedup < 1)
**Prevention**: 
- f = fraction of execution time that can be improved (NOT instruction count unless CPI same)
- k = speedup factor of the improved portion (>1 for improvement)
- Formula: Speedup = 1 / [(1-f) + f/k]

### 2.5 Pipeline Stall Miscounting
**Mistake**: Incorrectly counting stall cycles in pipeline diagrams or calculations.
**Common Variants**:
- Forgetting that load-use hazard requires 1 stall (even with forwarding)
- Miscounting branch penalty (is it 1 or 2 cycles?)
- Not counting structural hazards
- Confusing when forwarding can vs. cannot resolve hazard
**Examples**:
- Given dependency: lw x1, 0(x2) followed by add x3, x1, x4
- With forwarding: need 1 stall (load-use hazard)
- Wrong: 0 stalls (thinking forwarding solves all)
- Wrong: 2 stalls (overcounting)
**Detection**: CPI values that don't match pipeline diagram analysis
**Prevention**: 
- Memorize hazard resolutions:
  - ALU→ALU: forwarding, 0 stalls
  - Load→ALU: load-use hazard, 1 stall
  - Branch: depends on prediction/resolution timing
  - Structural: stalls if resource conflict
- Draw pipeline diagram when unsure

## 3. IEEE 754 Errors (MEDIUM FREQUENCY)

### 3.1 Bias Errors
**Mistake**: Incorrect bias value for exponent.
**Examples**:
- Using bias = 128 instead of 127 for single-precision
- Using bias = 1024 instead of 1023 for double-precision (less common in this course)
**Detection**: Converted values wrong by factor of 2
**Prevention**: Memorize: single-precision bias = 127, double-precision = 1023

### 3.2 Hidden Bit Errors
**Mistake**: Forgetting the implicit leading 1 for normal numbers.
**Examples**:
- For 1.0: fraction = 0, but value = (-1)^0 × (1 + 0) × 2^(127-127) = 1 × 1 × 1 = 1
- Wrong: using (0 + f) instead of (1 + f) → would get 0
**Detection**: Values for normal numbers coming out too small (often zero or subnormal)
**Prevention**: Remember: normal numbers have format 1.fraction × 2^(exponent-bias)
- Only denormal numbers (exponent field = 0) have 0.fraction

### 3.3 Denormal/Zero Confusion
**Mistake**: Not handling special cases correctly.
**Examples**:
- Confusing ±0 (exponent=0, fraction=0) with denormal numbers
- Thinking denormal numbers have exponent = -127 (it's -126)
**Detection**: Incorrect classification of special values
**Prevention**: Memorize special cases:
- Exponent=0, Fraction=0 → ±0
- Exponent=0, Fraction≠0 → denormal: (-1)^s × (0.fraction) × 2^(-126)
- Exponent=255, Fraction=0 → ±∞
- Exponent=255, Fraction≠0 → NaN

### 3.4 Spacing Calculation Errors
**Mistake**: Incorrect exponent usage in spacing formula.
**Examples**:
- For value 2^E, spacing = 2^(E-23)
- Wrong: using 2^(E-24) or 2^(E-22)
- Confusing actual exponent E with biased exponent field e
**Detection**: Spacing values off by factor of 2, 4, 8, etc.
**Prevention**: 
- For normal number: spacing = 2^(actual_exponent - 23)
- Where actual_exponent = biased_exponent_field - 127
- At exact power of two, check which side you're approaching from

### 3.5 Hex/Binary Conversion Errors
**Mistake**: Incorrect conversion between hex and binary.
**Examples**:
- Hex A = binary 1010, not 101
- Hex F = binary 1111, not 110
- Missing leading zeros: hex 0x0F = binary 00001111, not 1111
**Detection**: Machine code decoding gives wrong instruction
**Prevention**: Memorize hex→binary:
  - 0=0000, 1=0001, 2=0010, 3=0011, 4=0100, 5=0101, 6=0110, 7=0111
  - 8=1000, 9=1001, A=1010, B=1011, C=1100, D=1101, E=1110, F=1111
- Always use 4 bits per hex digit

## 4. Pipeline Errors (MEDIUM FREQUENCY)

### 4.1 Ideal Pipeline Assumptions
**Mistake**: Assuming ideal CPI=1 in all pipeline problems without checking for hazards.
**Examples**:
- Given a sequence with data hazards, calculating time as (IC+4)×T_clock
- Wrong: forgot to add stall cycles
**Detection**: Calculated time too low (optimistic)
**Prevention**: Always check for hazards before assuming ideal pipeline
- Unless problem states "ideal pipeline" or "no hazards"

### 4.2 Branch Penalty Misunderstanding
**Mistake**: Incorrect branch penalty assumption.
**Examples**:
- Assuming branch penalty is always 1 cycle
- Not accounting for branch prediction accuracy
**Detection**: Pipeline timing inconsistent with given branch behavior
**Prevention**: 
- Check when branch condition is evaluated in pipeline
- Penalty = number of instructions fetched incorrectly
- If prediction used: effective penalty = misprediction_rate × penalty_per_misprediction

### 4.3 Structural Hazard Oversight
**Mistake**: Forgetting resource conflicts that cause stalls.
**Examples**:
- Two instructions needing memory access in same cycle
- Multiple instructions needing same functional unit
**Detection**: Unexplained stalls in pipeline diagram
**Prevention**: List all resource requirements per instruction type and check for conflicts

## 5. Assembly Language Errors (MEDIUM FREQUENCY)

### 5.1 Register x0 Mistake
**Mistake**: Trying to write to register x0 (zero register).
**Examples**:
- add x0, x1, x2 [ignored - x0 always 0]
- sw x0, 0(x1) [stores 0, but trap is thinking x0 can be changed]
**Detection**: Code doesn't behave as expected; x0 remains 0
**Prevention**: Remember: x0 is hardwired to 0, writes are ignored, reads always return 0

### 5.2 Immediate Sign Extension Errors
**Mistake**: Not sign-extending immediates when required.
**Examples**:
- addi x1, x0, -1 → should encode imm = 2^12 - 1 = 4095
- Wrong: encoding imm = +1 (forgetting it's negative)
- Result: adds 1 instead of subtracting 1
**Detection**: Arithmetic gives wrong results (off by 2×|imm| for negative values)
**Prevention**: 
- For I-type, S-type, B-type, J-type immediates: sign-extend to 32 bits
- If immediate's MSB is 1, fill upper bits with 1s
- If immediate's MSB is 0, fill upper bits with 0s

### 5.3 Branch Condition Errors
**Mistake**: Incorrect evaluation of branch conditions (signed vs unsigned).
**Examples**:
- blt x1, x2, label: branch if x1 < x2 (signed comparison)
- bltu x1, x2, label: branch if x1 < x2 (unsigned comparison)
- Using wrong branch instruction for intended condition
**Detection**: Branches taken/not taken incorrectly
**Prevention**: 
- Signed branches: blt, bge, bltz, bgez
- Unsigned branches: bltu, bgeu
- Equality: beq, bne (same for signed/unsigned)

### 5.4 PC-Relative Addressing Errors
**Mistake**: Miscalculating branch/jump targets.
**Examples**:
- Forgetting that PC+4 is the base for offset calculation
- Not sign-extending the branch offset
- Confusing byte offset vs word offset
**Detection**: Jumping to wrong instruction address
**Prevention**: 
- Target PC = PC+4 + sign_extended(offset)
- For branches: offset is in bytes, instruction must be aligned to 4 bytes
- For jal: offset is in bytes, target instruction word-aligned

## 6. Memory Hierarchy Errors (LOW-MEDIUM FREQUENCY)

### 6.1 AMAT Formula Errors
**Mistake**: Incorrect AMAT calculation.
**Examples**:
- AMAT = Hit_time × Miss_rate + Miss_penalty [missing hit_time on miss path]
- AMAT = Hit_time + Miss_rate [missing miss_penalty multiplier]
**Detection**: AMAT values that don't make sense given hit/miss times
**Prevention**: Remember: 
- On hit: time = hit_time
- On miss: time = hit_time + miss_penalty
- AMAT = (1-mr)×ht + mr×(ht+mp) = ht + mr×mp

### 6.2 Hit Rate Confusion
**Mistake**: Confusing hit rate and miss rate.
**Examples**:
- Given hit rate = 95%, using 0.95 as miss rate
- Formula: AMAT = hit_time + (1-hit_rate)×miss_penalty
**Detection**: AMAT improves when hit rate decreases (illogical)
**Prevention**: Always check: miss_rate = 1 - hit_rate
- Verify 0 ≤ hit_rate ≤ 1

### 6.3 Multi-Level Cache Errors
**Mistake**: Incorrectly calculating AMAT for multi-level cache.
**Examples**:
- For L1/L2: AMAT = Hit_time_L1 + MR_L1×(Hit_time_L2 + MR_L2×Miss_penalty)
- Wrong: using MR_L2 instead of MR_L1×MR_L2 for main memory access
**Detection**: Inaccurate miss penalty calculation
**Prevention**: 
- AMAT = Hit_time_L1 + Miss_Rate_L1 × (Hit_time_L2 + Miss_Rate_L2 × Miss_penalty_to_mem)
- Or recursively: AMAT_L1 = Hit_L1 + Miss_Rate_L1 × AMAT_L2

## 7. Cost Calculation Errors (LOW FREQUENCY)

### 7.1 Dies Per Wafer Area Errors
**Mistake**: Using diameter instead of radius, or forgetting π.
**Examples**:
- Wafer diameter = 300mm → radius = 150mm
- Wrong: using 300mm in area formula: π×(300)^2
- Wrong: using (300)^2 without π
**Detection**: Dies per wafer off by factor of ~4 or more
**Prevention**: 
- Area = π × r^2, where r = radius
- If given diameter d: r = d/2, so Area = π × (d/2)^2 = π × d^2 / 4
- Remember the π and the /4 when using diameter

### 7.2 Yield Calculation Errors
**Mistake**: Mishandling yield percentages or using wrong model.
**Examples**:
- Yield = 85% → using 85 instead of 0.85 in calculations
- Using linear yield model when exponential is needed (rare in problems)
**Detection**: Cost per die values that are impossibly low or high
**Prevention**: 
- Always convert percentage to fraction: divide by 100
- Unless told otherwise, use simple model: Good_Dies = Total_Dies × Yield
- Check that yield fraction is between 0 and 1

### 7.3 Cost Per Die Errors
**Mistake**: Forgetting to divide by good dies, or adding instead of multiplying.
**Examples**:
- Cost per die = Wafer_cost × Good_Dies [should be division]
- Cost per die = Wafer_cost / Total_Dies [should use good dies]
**Detection**: Cost per die decreases when yield increases (illogical)
**Prevention**: 
- Cost per die = Total cost / Number of good units
- If yield decreases, good dies decrease, cost per die should increase

## 8. Logical Reasoning Errors (MEDIUM FREQUENCY)

### 8.1 Plausibility Checking
**Mistake**: Not checking if answer makes physical sense.
**Examples**:
- Negative execution time, cycles, or instruction count
- CPI < 0 or CPI >> 50 for reasonable workloads
- Clock frequency in THz range for silicon chip
- Energy per exponent in TeV range
**Detection**: Answer violates basic physical constraints
**Prevention**: Always ask: "Does this answer make sense?"
- Estimate reasonable ranges before calculating
- Check units and orders of magnitude

### 8.2 Intermediate Result Errors
**Mistake**: Using wrong intermediate value in multi-step problem.
**Examples**:
- Calculating correct CPI but using it in wrong formula later
- Solving for correct value but reporting the wrong variable
- Rounding intermediate results too early causing cascading error
**Detection**: Final answer doesn't match expected pattern or relationships
**Prevention**: 
- Write down what each variable represents
- Check that you're solving for the requested quantity
- Keep extra precision in intermediate steps
- Verify intermediate results make sense

### 8.3 Assumption Violations
**Mistake**: Violating stated problem assumptions.
**Examples**:
- Problem says "assume ideal pipeline" but you add stalls
- Problem gives specific CPI values but you calculate different ones
- Problem assumes single-cycle datapath but you analyze pipeline
**Detection**: Solution doesn't match problem constraints
**Prevention**: 
- List all given assumptions at start
- Refer back to them when solving
- If assuming something not stated, question if it's justified

## 9. Exam-Specific Traps

### 9.1 "Easy Points" Misjudgment
**Mistake**: Spending too much time on simple problems or rushing complex ones.
**Observation**: Exams often have:
- 30-40% easy points (definitions, simple unit conversions)
- 40-50% medium points (multi-step calculations)
- 10-20% hard points (complex multi-concept problems)
**Prevention**: 
- Quickly scan entire exam first
- Do easy points first to secure base score
- Allocate time proportionally to points available

### 9.2 Missing Negative Numbers
**Mistake**: Not handling two's complement or signed/unsigned correctly.
**Examples**:
- Immediate value -1 encoded as 0xFFFFFFFF
- Comparing register values: is -1 < 2? (yes signed, no unsigned if treated as large positive)
**Detection**: Branch conditions or arithmetic give unexpected results
**Prevention**: 
- Remember two's complement: negative numbers have MSB=1
- For comparisons: use correct branch instruction (signed vs unsigned)
- When in doubt, sign-extend to full width before comparing

### 9.3 Boundary Condition Errors
**Mistake**: Off-by-one errors in loops, array indexing, or special cases.
**Examples**:
- Loop for i=0 to N-1 implemented as i=0 to N (executes N+1 times)
- Array indexing: accessing element N in 0..N-1 array
- Special cases: power of two, zero, max/min values in IEEE 754
**Detection**: Incorrect iteration count, memory corruption, special value mishandling
**Prevention**: 
- For loops: verify start, end, and increment conditions
- For arrays: valid indices are 0 to length-1
- Check edge cases: 0, 1, -1, powers of two, max/min representable

## Prevention Strategies

### General Approach
1. **Write units everywhere** - catches 80% of unit errors
2. **Estimate before calculating** - catches plausibility errors
3. **Check intermediate results** - catches cascading errors
4. **Write formula before plugging numbers** - catches formula selection errors
5. **Review assumptions** - catches assumption violation errors

### Specific to Problem Types
- **Performance problems**: Write T = IC × CPI / f first
- **CPI problems**: Write CPI = Σ(%_i × CPI_i)/100 first
- **IEEE 754**: Identify normal/denormal/special first
- **Pipeline**: Draw timeline or list hazards first
- **Assembly**: Trace register values step by step
- **Units**: Convert everything to base units (Hz, seconds, Farads, Volts) first

### Memory Aids
- **CPI range**: Typical values 0.5-5.0 for realistic workloads
- **Clock frequencies**: MHz to GHz range for course problems
- **Execution times**: Usually milliseconds to seconds range
- **MIPS/MFLOPS**: Usually tens to thousands range
- **Power**: Usually watts to tens of watts range for course examples
- **Temperature**: Normally 300-400K range (not relevant but good to know)

By being aware of these common mistakes and actively checking for them during problem solving, students can significantly improve their accuracy on exams and exercises.