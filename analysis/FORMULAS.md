# Essential Formulas
## Computer Architecture Course (NKUA DIT)

All formulas required by the course with explanations, derivations, and units.

## 1. Performance Fundamentals

### 1.1 CPU Execution Time
**Formula**: T = IC × CPI × T_clock
**Where**:
- T = CPU execution time (seconds)
- IC = Instruction Count (number of instructions executed)
- CPI = Cycles Per Instruction (average clock cycles per instruction)
- T_clock = Clock Cycle Time (seconds per cycle)

**Derivation**: 
- Each instruction takes CPI clock cycles
- IC instructions take IC × CPI clock cycles total
- Each clock cycle takes T_clock seconds
- Total time = (IC × CPI) × T_clock

**Units**: seconds = (instructions) × (cycles/instruction) × (seconds/cycle)

**Related Forms**:
- T_clock = 1 / f (where f = clock frequency in Hz)
- T = IC × CPI / f

### 1.2 Clock Frequency and Period
**Formula**: f = 1 / T_clock  or  T_clock = 1 / f
**Where**:
- f = clock frequency (Hz = cycles/second)
- T_clock = clock cycle time (seconds/cycle)

**Units**: Hz = 1 / seconds

### 1.3 Cycles Per Instruction (CPI)
**Formula**: CPI = Σ(CPI_i × IC_i) / IC_total
**Where**:
- CPI_i = CPI for instruction type i
- IC_i = instruction count for type i
- IC_total = total instruction count

**Simplified Form** (when given percentages):
- CPI = Σ(CPI_i × Percentage_i) / 100
- Where Percentage_i = percentage of instructions that are type i

**Units**: dimensionless (cycles/instruction)

### 1.4 Instructions Per Second (IPS) and MIPS
**Formula**: IPS = IC / T
**MIPS** = IPS / 10^6 = IC / (T × 10^6)
**Alternative**: MIPS = f / (CPI × 10^6)

**Where**:
- IPS = Instructions Per Second
- MIPS = Millions of Instructions Per Second
- IC = Instruction Count
- T = execution time (seconds)
- f = clock frequency (Hz)
- CPI = Cycles Per Instruction

**Units**: MIPS = millions of instructions/second

### 1.5 MFLOPS (Millions of Floating Point Operations Per Second)
**Formula**: MFLOPS = FPOP / (T × 10^6)
**Where**:
- FPOP = Floating Point Operations count
- T = execution time (seconds)

**Alternative**: MFLOPS = (Fraction of FP instructions × IC) / (T × 10^6)

**Units**: MFLOPS = millions of floating point operations/second

### 1.6 Speedup
**Formula**: Speedup = T_old / T_new = Performance_new / Performance_old
**Where**:
- T_old = execution time before improvement
- T_new = execution time after improvement
- Performance ∝ 1/T (performance is inversely proportional to time)

**Units**: dimensionless ratio

### 1.7 Amdahl's Law
**Formula**: Speedup = 1 / [(1 - f) + f/k]
**Where**:
- f = fraction of execution time that can be improved
- k = speedup of the improvable portion
- (1-f) = fraction that cannot be improved

**Derivation**:
- Original time: T = T_(un improvable) + T_improvable
- New time: T' = T_(un improvable) + T_improvable/k
- Since T_improvable = f×T and T_(un improvable) = (1-f)×T:
- T' = (1-f)×T + (f×T)/k = T × [(1-f) + f/k]
- Speedup = T/T' = 1 / [(1-f) + f/k]

**Units**: dimensionless ratio

### 1.8 Efficiency (for parallel systems)
**Formula**: Efficiency = Speedup / Number_of_Processors
**Where**:
- Speedup = actual speedup achieved
- Number_of_Processors = number of processing units used

**Alternative**: Efficiency = (T_sequential / (p × T_parallel)) × 100%
**Units**: percentage or fraction (0-1 or 0%-100%)

## 2. Pipeline Formulas

### 2.1 Ideal Pipeline Execution Time
**Formula**: T_ideal = (IC + k - 1) × T_clock
**Where**:
- IC = Instruction Count
- k = number of pipeline stages
- T_clock = clock cycle time

**Derivation**: 
- First instruction takes k cycles to complete
- Each subsequent instruction takes 1 cycle (ideal pipeline)
- Total cycles = k + (IC - 1) = IC + k - 1
- Total time = (IC + k - 1) × T_clock

**Units**: seconds

### 2.2 Pipeline CPI with Stalls
**Formula**: CPI_pipeline = 1 + Stalls_per_Instruction
**Where**:
- CPI_pipeline = actual CPI in pipelined implementation
- Stalls_per_Instruction = average number of stall cycles per instruction

**Units**: CPI_pipeline = dimensionless, Stalls_per_Instruction = dimensionless

**Alternative**: CPI_pipeline = Total_Cycles / IC
**Where**: Total_Cycles = Ideal_Cycles + Stall_Cycles = IC + Stall_Cycles

### 2.3 Speedup from Pipelining
**Formula**: Speedup = T_nonpipelined / T_pipelined
**Where**:
- T_nonpipelined = execution time without pipelining
- T_pipelined = execution time with pipelining

**For same IC**: Speedup = (IC × CPI_nonpipe × T_clock) / (IC × CPI_pipe × T_clock) = CPI_nonpipe / CPI_pipe
**Since CPI_nonpipe > 1 and CPI_pipe ≈ 1 (ideal)**: Speedup ≈ CPI_nonpipe

**Units**: dimensionless ratio

### 2.4 Maximum Pipeline Speedup
**Formula**: Maximum Speedup = Number_of_Pipeline_Stages (k)
**Where**:
- k = number of pipeline stages (typically 5 for classic RISC)
- Achieved only when CPI_pipe = 1 (no stalls) and CPI_nonpipe = k

**Units**: dimensionless ratio

### 2.5 Stall Cycle Calculation
**Formula**: Stall_Cycles = Σ(Hazard_Stall_Cycles)
**Where**:
- Hazard_Stall_Cycles = stalls inserted to resolve a specific hazard
- Sum over all hazards in instruction sequence

**Units**: dimensionless (count of clock cycles)

## 3. IEEE 754 Floating Point

### 3.1 Single-Precision Format
**Structure**: 1 bit sign (s), 8 bits exponent (e), 23 bits fraction (f)
**Bit Layout**: [31] = s, [30:23] = e, [22:0] = f

### 3.2 Value Calculation
**Normal Numbers** (0 < e < 255):
**Formula**: Value = (-1)^s × (1 + f) × 2^(e-127)
**Where**:
- s = sign bit (0=positive, 1=negative)
- f = fraction interpreted as binary fraction: f = Σ(b_i × 2^-(i+1)) for i=0..22
- e = exponent field value (unsigned integer)
- 127 = bias for single-precision

**Units**: dimensionless (the represented real number)

**Denormalized Numbers** (e = 0, f ≠ 0):
**Formula**: Value = (-1)^s × (0 + f) × 2^(-126)
**Note**: exponent fixed at -126, no leading 1

**Special Values**:
- Zero: e = 0, f = 0 (±0 depending on sign bit)
- Infinity: e = 255, f = 0 (±∞ depending on sign bit)
- NaN (Not a Number): e = 255, f ≠ 0

### 3.3 Floating Point Spacing
**Formula**: Spacing = 2^(e-127-23) = 2^(e-150) for normal numbers
**Where**:
- e = actual exponent (not the biased field value)
- For number 2^E, spacing = 2^(E-23)

**Derivation**:
- Numbers with exponent E have form: (±)1.bbbbb... × 2^E
- The fraction part has 23 bits of resolution
- Least significant bit of fraction represents 2^-23
- Therefore spacing = 2^E × 2^-23 = 2^(E-23)
- Since E = e - 127: spacing = 2^((e-127)-23) = 2^(e-150)

**Units**: same as the floating point value being represented (absolute difference)

### 3.4 Conversion Procedures

**Decimal to IEEE 754**:
1. Determine sign (0 for ≥0, 1 for <0)
2. Convert |number| to binary scientific notation: 1.bbb... × 2^E
3. Calculate biased exponent: e = E + 127
4. Extract fraction: take bits after leading 1, pad/truncate to 23 bits
5. Assemble: [sign][8-bit exponent][23-bit fraction]

**IEEE 754 to Decimal**:
1. Extract sign bit s
2. Extract exponent field e
3. Extract fraction field f
4. If 0 < e < 255: value = (-1)^s × (1 + f) × 2^(e-127)
5. If e = 0 and f = 0: value = 0
6. If e = 0 and f ≠ 0: value = (-1)^s × (0 + f) × 2^(-126) (denormal)
7. If e = 255 and f = 0: value = ±∞
8. If e = 255 and f ≠ 0: value = NaN

## 4. Power and Energy

### 4.1 Dynamic Power Consumption
**Formula**: P_dynamic = α × C × V² × f
**Where**:
- P_dynamic = dynamic power dissipation (Watts)
- α = activity factor (fraction of clock cycles where switching occurs)
- C = load capacitance being switched (Farads)
- V = supply voltage (Volts)
- f = clock frequency (Hz)

**Derivation**:
- Energy per transition = ½ × C × V² (charging capacitor)
- Average energy per cycle = α × ½ × C × V² (α fraction of cycles have transition)
- But each transition involves charging AND discharging, so full CV² per transition
- Actually: Energy per full cycle = α × C × V²
- Power = Energy per second = (α × C × V²) × f
- Note: The ½ factor comes from capacitor energy formula, but full charge/discharge cycle uses CV²

**Units**: Watts = (dimensionless) × (Farads) × (Volts²) × (Hz)
        = F × V² / s = (C/V) × V² / s = C×V / s = A×V = W

### 4.2 Static Power (Leakage)
**Formula**: P_static = I_leakage × V
**Where**:
- P_static = static power dissipation (Watts)
- I_leakage = leakage current (Amperes)
- V = supply voltage (Volts)

**Note**: Often provided as a value or percentage of total power in problems

### 4.3 Total Power
**Formula**: P_total = P_dynamic + P_static

### 4.4 Energy Consumption
**Formula**: E = P × T
**Where**:
- E = energy consumed (Joules)
- P = power (Watts)
- T = time duration (seconds)

**Units**: Joules = Watts × seconds

### 4.5 Energy per Instruction
**Formula**: Energy_per_Instruction = E_total / IC
**Where**:
- E_total = total energy consumed (Joules)
- IC = Instruction Count

**Alternative**: Energy_per_Instruction = (P_total × T) / IC

**Units**: Joules per instruction

## 5. Memory and Storage

### 5.1 Average Memory Access Time (AMAT)
**Formula**: AMAT = Hit_time + Miss_rate × Miss_penalty
**Where**:
- AMAT = average time to access memory (nanoseconds)
- Hit_time = time to access cache on hit (nanoseconds)
- Miss_rate = fraction of accesses that miss in cache
- Miss_penalty = additional time to fetch from lower level on miss (nanoseconds)

**Derivation**:
- On hit (probability 1-miss_rate): time = hit_time
- On miss (probability miss_rate): time = hit_time + miss_penalty
- AMAT = (1-mr)×ht + mr×(ht+mp) = ht + mr×mp

**Units**: nanoseconds (or any time unit, as long as consistent)

### 5.2 Cache Hit Rate
**Formula**: Hit_Rate = Hits / (Hits + Misses)
**Alternative**: Miss_Rate = 1 - Hit_Rate

**Units**: dimensionless fraction or percentage

### 5.3 Bits Required for Addressing
**Formula**: Address_Bits = ceil(log2(Memory_Size_in_Words))
**Where**:
- Memory_Size_in_Words = total number of addressable units
- ceil() = round up to next integer

**For byte-addressable memory**: Address_Bits = ceil(log2(Memory_Size_in_Bytes))

**Units**: number of bits (dimensionless count)

## 6. Cost and Manufacturing

### 6.1 Dies Per Wafer
**Formula**: DPW ≈ π × (Wafer_Radius)^2 / Die_Area
**Where**:
- DPW = Dies Per Wafer (approx)
- Wafer_Radius = radius of wafer (same units as die)
- Die_Area = area of one die
- π ≈ 3.14159

**Note**: Actual DPW is less due to partial dies at edge; this is upper bound
**More accurate**: DPW = floor(π × Wafer_Radius^2 / Die_Area) - edge_correction

**Units**: dimensionless count (dies)

### 6.2 Good Dies Per Wafer
**Formula**: GDW = DPW × Yield
**Where**:
- GDW = Good Dies Per Wafer
- DPW = Dies Per Wafer
- Yield = fraction of dies that are good (0-1 or 0%-100%)

**Units**: dimensionless count

### 6.3 Cost Per Die
**Formula**: Cost_per_Die = Wafer_Cost / GDW
**Where**:
- Cost_per_Die = average cost per good die
- Wafer_Cost = cost to process one wafer
- GDW = Good Dies Per Wafer

**Alternative** (includes testing/packaging):
- Cost_per_Die = (Wafer_Cost / GDW) + Test_Cost + Package_Cost

**Units**: currency units (dollars, euros, etc.) per die

### 6.4 Simple Yield Model
**Formula**: Yield = 1 / (1 + (Defects_per_unit_area × Die_Area)^n)
**Where**:
- Yield = fraction of good dies
- Defects_per_unit_area = defect rate (defects/area unit)
- Die_Area = area of die
- n = process-dependent parameter (often ~2 for simple model)

**Note**: Often simplified to linear model in problems: Yield = 1 - (Defect_rate × Die_Area)

## 7. Instruction Encoding (RISC-V)

### 7.1 Immediate Value Extraction

**I-type** (load, ALU immediate, jalr):
- imm[11:0] = instruction[31:20]
- Sign-extend to 32 bits: if bit[11] = 1, fill upper bits with 1s

**S-type** (store):
- imm[11:5] = instruction[31:25]
- imm[4:0] = instruction[11:7]
- imm[11:0] = concatenation imm[11:5]:imm[4:0]
- Sign-extend to 32 bits

**B-type** (branch):
- imm[12] = instruction[31]
- imm[10:5] = instruction[30:25]
- imm[4:1] = instruction[11:8]
- imm[11] = instruction[7]
- imm[12:1] = concatenation imm[12]:imm[10:5]:imm[11]:imm[4:1]
- imm[0] = 0 (implicitly, branches are even-aligned)
- Sign-extend imm[12:1] then append 0, or treat as word offset

**U-type** (lui, auipc):
- imm[31:12] = instruction[31:12]
- imm[11:0] = 0 (implicitly)
- For actual value: imm = imm[31:12] << 12

**J-type** (jal):
- imm[20] = instruction[31]
- imm[10:1] = instruction[30:21]
- imm[11] = instruction[20]
- imm[19:12] = instruction[19:12]
- imm[20:1] = concatenation imm[20]:imm[10:1]:imm[11]:imm[19:12]
- imm[0] = 0 (implicitly, jumps are byte-aligned but target must be word-aligned for jal?)
- Actually: imm[20:1] sign-extended, then append 0 for byte offset? 
- Standard: imm[20:10:1:11:19:12] forms 21-bit signed offset (imm[20] is sign bit)
- Then actual offset = sign-extended(imm[20:10:1:11:19:12]) 

**Note**: For J-type, the offset is in bytes, target PC = PC+4 + sign_extended(imm)

### 7.2 Instruction Format Identification

**Opcode** (always bits [6:0]):
- 0110011 = R-type (arithmetic/logical)
- 0010011 = I-type (ALU immediate)
- 0000011 = I-type (load)
- 0100011 = S-type (store)
- 1100011 = B-type (branch)
- 0110111 = U-type (lui)
- 0010111 = U-type (auipc)
- 1101111 = J-type (jal)
- 1100111 = I-type (jalr)

**Important funct3/funct7 values**:
- R-type ALU:
  - funct3=000, funct7=0000000 → ADD
  - funct3=000, funct7=0100000 → SUB
  - funct3=001, funct7=0000000 → SLL
  - funct3=010, funct7=0000000 → SLT
  - funct3=011, funct7=0000000 → SLTU
  - funct3=100, funct7=0000000 → XOR
  - funct3=101, funct7=0000000 → SRL
  - funct3=101, funct7=0100000 → SRA
  - funct3=110, funct7=0000000 → OR
  - funct3=111, funct7=0000000 → AND

- I-type ALU immediate:
  - funct3=000 → ADDI
  - funct3=010 → SLTI
  - funct3=011 → SLTIU
  - funct3=100 → XORI
  - funct3=101 → SRLI (shamt in imm[11:7])
  - funct3=101 → SRAI (shamt in imm[11:7], bit[30]=1)
  - funct3=110 → ORI
  - funct3=111 → ANDI

- Branches (B-type):
  - funct3=000 → BEQ
  - funct3=001 → BNE
  - funct3=100 → BLT
  - funct3=101 → BGE
  - funct3=110 → BLTU
  - funct3=111 → BGEU

## 8. Conversion Factors and Constants

### 8.1 Time Units
- 1 second = 10^3 milliseconds = 10^6 microseconds = 10^9 nanoseconds = 10^12 picoseconds
- 1 ns = 10^-9 s, 1 μs = 10^-6 s, 1 ms = 10^-3 s

### 8.2 Frequency Units
- 1 Hz = 1 cycle/second
- 1 kHz = 10^3 Hz, 1 MHz = 10^6 Hz, 1 GHz = 10^9 Hz

### 8.3 Memory Units
- 1 bit = 1/8 byte
- 1 byte = 8 bits
- 1 KB = 2^10 bytes = 1024 bytes
- 1 MB = 2^20 bytes = 1,048,576 bytes
- 1 GB = 2^30 bytes = 1,073,741,824 bytes

### 8.4 Powers of Two (Frequently Used)
- 2^0 = 1, 2^1 = 2, 2^2 = 4, 2^3 = 8, 2^4 = 16
- 2^5 = 32, 2^6 = 64, 2^7 = 128, 2^8 = 256
- 2^9 = 512, 2^10 = 1024, 2^11 = 2048, 2^12 = 4096
- 2^13 = 8192, 2^14 = 16384, 2^15 = 32768, 2^16 = 65536
- 2^20 = 1,048,576, 2^30 = 1,073,741,824

### 8.5 Mathematical Constants
- log2(2) = 1, log2(4) = 2, log2(8) = 3, log2(16) = 4
- ln(2) ≈ 0.693, log10(2) ≈ 0.301
- π ≈ 3.14159
- e ≈ 2.71828

## 9. Application-Specific Formulas

### 9.1 Yield Calculation (Simplified)
**Formula**: Yield = 1 - (Defect_Rate × Die_Area)
**Where**:
- Yield = fraction of good dies
- Defect_Rate = defects per unit area
- Die_Area = area of die
**Note**: This linear approximation works for small defect rates × area

### 9.2 Execution Time Improvement
**Formula**: % Improvement = [(T_old - T_new) / T_old] × 100%
**Alternative**: % Improvement = [1 - (T_new / T_old)] × 100%

### 9.3 Cost Performance Analysis
**Formula**: Cost Performance = Performance / Cost
**Higher is better** - more performance per unit cost

### 9.4 Energy Efficiency
**Formula**: Energy Efficiency = Performance / Energy
**Higher is better** - more performance per unit energy
**Alternative**: Performance per Watt = (operations/second) / Watts

## Summary of Key Formulas to Memorize

**Performance**:
- T = IC × CPI / f
- CPI = Σ(CPI_i × %_i) / 100
- MIPS = f / (CPI × 10^6)
- Speedup = T_old / T_new
- Amdahl's Law: Speedup = 1 / [(1-f) + f/k]

**Pipeline**:
- T_ideal = (IC + k - 1) × T_clock
- CPI_pipe = 1 + stalls_per_instruction
- Max speedup = k (pipeline stages)

**Power/Energy**:
- P_dynamic = α × C × V² × f
- E = P × T
- Energy per instruction = E / IC

**Memory**:
- AMAT = Hit_time + Miss_rate × Miss_penalty

**Cost**:
- Dies per wafer ≈ π × R^2 / A_die
- Cost per die = Wafer_cost / (DPW × Yield)

**IEEE 754**:
- Value = (-1)^s × (1 + f) × 2^(e-127) for normal numbers
- Spacing = 2^(E-23) for value ≈ 2^E

**Unit Conversions**:
- Always check: GHz→Hz (×10^9), ms→s (×10^-3), ns→s (×10^-9), etc.
- Capacitance: pF→F (×10^-12)