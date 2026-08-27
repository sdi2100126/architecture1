# Computer Architecture Course Syllabus (NKUA DIT)

## Based on Provided Course Material

### Course Overview
This course covers the fundamentals of computer architecture with a focus on RISC-V architecture, performance analysis, and hardware-software interaction.

### Main Topics

#### 1. Introduction to Computer Architecture
- Abstraction layers: Application, Algorithm, Programming Language, OS/Virtual Machines, ISA, Microarchitecture, Gates/RTL, Circuits, Devices, Physics
- Technology trends (Moore's Law, technology scaling)
- Performance metrics: Execution time, clock frequency, CPI
- Power and energy consumption
- Cost analysis
- Reliability and security considerations

#### 2. Performance Analysis
- Execution Time = Instruction Count × CPI × Clock Cycle Time
- CPI (Cycles Per Instruction) breakdown by instruction type
- MIPS (Millions of Instructions Per Second) calculation
- MFLOPS (Millions of Floating Point Operations Per Second)
- Speedup calculations
- Amdahl's Law
- Energy per instruction
- Performance per Watt

#### 3. Instruction Set Architecture (ISA)
- RISC-V ISA (32-bit base integer ISA)
- Instruction formats: R-type, I-type, S-type, B-type, U-type, J-type
- Register naming and usage (x0-x31, zero, ra, sp, gp, tp, t0-t6, s0-s11, a0-a7)
- Instruction categories: Arithmetic, Logical, Load/Store, Branches, Jal/Jalr, System
- Immediate values and sign extension
- PC-relative addressing
- Pseudoinstructions

#### 4. RISC-V Assembly Language Programming
- Basic program structure (.text, .data, .globl _start)
- System calls (ecall with a7 register)
- Data transfer instructions (lw, sw, lb, lbu, sb, etc.)
- Arithmetic and logical operations (add, sub, and, or, xor, sll, srl, sra)
- Branch instructions (beq, bne, blt, bge, bltu, bgeu)
- Jump and link instructions (jal, jalr)
- Control flow patterns: loops (for, while), if-then-else, switch/case
- Function calls and stack management ( prologue/epilogue, saving ra and s-registers)
- Array and string processing
- Character manipulation (ASCII conversions)
- Floating-point operations (RV32F extension)
- IEEE 754 floating-point representation

#### 5. Pipelining
- Single-cycle vs multi-cycle vs pipeline datapaths
- Pipeline stages: IF, ID, EX, MEM, WB
- Pipeline hazards: Structural, Data, Control
- Hazard detection and forwarding/stalls
- Branch prediction and mitigation
- Pipeline performance calculation (ideal CPI = 1)
- Speedup from pipelining
- Impact of stalls on CPI and performance

#### 6. Memory Hierarchy
- Cache organization and performance
- Average Memory Access Time (AMAT)
- Cache hierarchy: L1, L2, L3
- Main memory and virtual memory
- Page tables and TLB

#### 7. I/O Systems
- Programmed I/O
- Interrupt-driven I/O
- DMA (Direct Memory Access)
- Buses and interfaces

#### 8. Multiprocessing
- Flynn's taxonomy (SISD, SIMD, MISD, MIMD)
- Multicore processors
- Cache coherence
- Synchronization primitives

#### 9. Power and Energy
- Dynamic power: P = α × C × V² × f
- Static power (leakage)
- Energy = Power × Time
- Power optimization techniques

### Course Tools and Simulators
- RARS (RISC-V Assembler and Runtime Simulator)
- QtRVSim (RISC-V visualization simulator)

### Textbook References
- Computer Organization and Design: The Hardware/Software Interface (RISC-V Edition) by Patterson & Hennessy

### Assessment
- Based on exam solutions: Problems cover numerical calculations, assembly code analysis, pipeline hazard detection, performance comparisons, and design trade-offs.