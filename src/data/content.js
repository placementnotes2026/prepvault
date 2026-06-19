// ==========================================================
//  PrepVault content data — all in English
//  Backend connect karte time, isko API se replace karna.
// ==========================================================

// ---- 12 NOTE TOPICS ----
export const NOTES = [
  {
    id: 1, subject: "Verilog", tag: "HDL", pages: 14, type: "TEXT",
    title: "Verilog HDL Fundamentals",
    body: `<h3>What is Verilog?</h3><p>Verilog is a Hardware Description Language (HDL) used to model and design digital circuits at different levels of abstraction — behavioral, dataflow, and gate level.</p>
    <h3>Data Types</h3><ul><li><code>wire</code> — continuous assignment, combinational connections</li><li><code>reg</code> — holds value, used inside procedural blocks</li><li><code>integer</code>, <code>parameter</code>, <code>genvar</code></li></ul>
    <h3>Blocking vs Non-blocking</h3><p>Use blocking (<code>=</code>) for combinational logic and non-blocking (<code>&lt;=</code>) for sequential logic to avoid race conditions.</p>
    <h3>always Block</h3><p><code>always @(posedge clk)</code> for synchronous logic, <code>always @(*)</code> for combinational logic.</p>`
  },
  {
    id: 2, subject: "Digital IC", tag: "Design", pages: 12, type: "TEXT",
    title: "Digital IC Design",
    body: `<h3>Overview</h3><p>Digital IC design converts a functional specification into a manufacturable chip using standard cells, covering logic design, timing, power, and area trade-offs.</p>
    <h3>Design Flow</h3><ul><li>Specification &amp; architecture</li><li>RTL coding &amp; verification</li><li>Logic synthesis</li><li>Physical design</li><li>Sign-off &amp; tape-out</li></ul>
    <h3>Standard Cells</h3><p>Pre-characterized library cells (AND, OR, flip-flops) with known timing, power, and area used by synthesis tools.</p>`
  },
  {
    id: 3, subject: "RTL to GDS", tag: "PnR", pages: 18, type: "TEXT",
    title: "RTL to GDSII Flow",
    body: `<h3>The Complete Flow</h3><p>RTL-to-GDSII is the backend flow that turns synthesized RTL into a physical layout ready for fabrication.</p>
    <h3>Key Stages</h3><ul><li><b>Synthesis</b> — RTL to gate-level netlist</li><li><b>Floorplanning</b> — chip area, macro placement, power grid</li><li><b>Placement</b> — standard cell positions</li><li><b>CTS</b> — Clock Tree Synthesis, balanced clock</li><li><b>Routing</b> — metal interconnects</li><li><b>Sign-off</b> — STA, DRC, LVS</li><li><b>GDSII</b> — final layout database</li></ul>`
  },
  {
    id: 4, subject: "Testing & Verification", tag: "DFT", pages: 15, type: "TEXT",
    title: "Testing and Verification",
    body: `<h3>Verification vs Testing</h3><p>Verification checks the design is functionally correct (pre-silicon). Testing checks the manufactured chip is defect-free (post-silicon).</p>
    <h3>DFT Techniques</h3><ul><li><b>Scan chains</b> — convert flip-flops into shift registers</li><li><b>ATPG</b> — Automatic Test Pattern Generation</li><li><b>BIST</b> — Built-In Self Test</li><li><b>Boundary scan</b> — JTAG</li></ul>
    <h3>Fault Models</h3><p>Stuck-at faults, transition faults, and bridging faults model real manufacturing defects.</p>`
  },
  {
    id: 5, subject: "Low Power Design", tag: "Power", pages: 13, type: "TEXT",
    title: "Low Power Design",
    body: `<h3>Why Low Power?</h3><p>Battery life, heat, and reliability all depend on power. Total power = dynamic + static (leakage) power.</p>
    <h3>Techniques</h3><ul><li><b>Clock gating</b> — disable clock to idle blocks</li><li><b>Power gating</b> — shut off power to unused blocks</li><li><b>Multi-Vt cells</b> — high-Vt for low leakage</li><li><b>DVFS</b> — Dynamic Voltage &amp; Frequency Scaling</li><li><b>Multi-voltage domains</b></li></ul>`
  },
  {
    id: 6, subject: "STA", tag: "Timing", pages: 16, type: "TEXT",
    title: "Static Timing Analysis (STA)",
    body: `<h3>What is STA?</h3><p>STA verifies the timing of a design across all paths without simulation, checking setup and hold constraints.</p>
    <h3>Setup Time</h3><p>Data must be stable before the clock edge.</p><ul><li><code>Tclk ≥ Tcq + Tcomb + Tsetup − Tskew</code></li></ul>
    <h3>Hold Time</h3><p>Data must remain stable after the clock edge.</p><ul><li><code>Tcq + Tcomb ≥ Thold + Tskew</code></li></ul>
    <h3>Key Terms</h3><p>Slack, critical path, setup/hold violation, clock skew, clock latency.</p>`
  },
  {
    id: 7, subject: "FIFO", tag: "Memory", pages: 11, type: "TEXT",
    title: "FIFO Design (Sync & Async)",
    body: `<h3>What is a FIFO?</h3><p>First-In-First-Out buffer used to transfer data between blocks, often across clock domains.</p>
    <h3>Synchronous FIFO</h3><p>Read and write share the same clock. Simple full/empty logic.</p>
    <h3>Asynchronous FIFO</h3><p>Separate read and write clocks. Uses Gray-coded pointers and 2-FF synchronizers to safely compare across domains.</p>
    <h3>Full / Empty</h3><p>Empty when read == write pointer; full when write pointer wraps and MSBs differ.</p>`
  },
  {
    id: 8, subject: "CDC", tag: "Async", pages: 12, type: "TEXT",
    title: "Clock Domain Crossing (CDC)",
    body: `<h3>Metastability</h3><p>When a signal crosses clock domains, a flip-flop can go metastable. A 2-FF synchronizer resolves single-bit signals.</p>
    <h3>Techniques</h3><ul><li>2-FF synchronizer (single bit)</li><li>Gray code for multi-bit counters</li><li>Async FIFO for data buses</li><li>MUX recirculation / handshake synchronizers</li></ul>
    <h3>Common Bugs</h3><p>Data incoherency, reconvergence, and missing synchronizers cause silicon failures.</p>`
  },
  {
    id: 9, subject: "RISC-V", tag: "Processor", pages: 17, type: "TEXT",
    title: "RISC-V Processor Design",
    body: `<h3>What is RISC-V?</h3><p>An open, free ISA based on RISC principles. Modular base + extensions (M, A, F, D, C).</p>
    <h3>5-Stage Pipeline</h3><ul><li>IF — Instruction Fetch</li><li>ID — Instruction Decode</li><li>EX — Execute</li><li>MEM — Memory Access</li><li>WB — Write Back</li></ul>
    <h3>Hazards</h3><p>Data hazards (forwarding), control hazards (branch prediction), and structural hazards.</p>`
  },
  {
    id: 10, subject: "Frequency Divider", tag: "Clocking", pages: 8, type: "TEXT",
    title: "Frequency Divider",
    body: `<h3>Divide-by-2</h3><p>A single toggle flip-flop (T-FF) divides the clock by 2.</p>
    <h3>Divide-by-N (even)</h3><p>Use a counter; toggle output at N/2 count.</p>
    <h3>Divide-by-N (odd)</h3><p>Combine posedge and negedge triggered logic to get a 50% duty cycle for odd divisors (e.g. divide-by-3).</p>`
  },
  {
    id: 11, subject: "Digital Electronics", tag: "Basics", pages: 14, type: "TEXT",
    title: "Digital Electronics",
    body: `<h3>Number Systems</h3><p>Binary, octal, hex, 2's complement, and BCD representations.</p>
    <h3>Combinational Logic</h3><ul><li>Multiplexers, decoders, encoders</li><li>Adders (ripple-carry, carry-lookahead)</li><li>Comparators</li></ul>
    <h3>Sequential Logic</h3><ul><li>Latches vs flip-flops</li><li>Counters, shift registers</li><li>Finite State Machines (Mealy &amp; Moore)</li></ul>`
  },
  {
    id: 12, subject: "COA", tag: "Architecture", pages: 16, type: "TEXT",
    title: "Computer Organization & Architecture (COA)",
    body: `<h3>Overview</h3><p>COA studies how a computer's hardware components work together — CPU, memory, and I/O.</p>
    <h3>Memory Hierarchy</h3><ul><li>Registers → Cache (L1/L2/L3) → RAM → Disk</li><li>Cache mapping: direct, associative, set-associative</li></ul>
    <h3>Pipelining</h3><p>Overlapping instruction execution to improve throughput; covers hazards and stalls.</p>
    <h3>Addressing Modes</h3><p>Immediate, direct, indirect, register, indexed.</p>`
  },
];

// ---- PYQs (sample, expand later) ----
export const PYQ = [
  {
    id: 101, subject: "STA", tag: "PYQ 2024", pages: 6, type: "TEXT",
    title: "GATE — Timing & Sequential Circuits",
    body: `<div class="qbox"><span class="qno">Q1 · 2024</span><p>Given Tcq = 0.3ns, combinational delay = 1.1ns, setup = 0.2ns. Find the maximum clock frequency.</p></div>
    <div class="qbox"><span class="qno">Q2 · 2024</span><p>Write the characteristic equation of a D flip-flop and draw its excitation table.</p></div>`
  },
  {
    id: 102, subject: "Verilog", tag: "PYQ 2023", pages: 5, type: "TEXT",
    title: "RTL & Verilog Coding",
    body: `<div class="qbox"><span class="qno">Q1</span><p>Write Verilog for a 4-bit synchronous up-counter with active-low reset.</p></div>
    <div class="qbox"><span class="qno">Q2</span><p>Explain the difference between blocking and non-blocking assignments with an example.</p></div>`
  },
];

// ---- TOP 20 VLSI COMPANIES ----
export const COMPANIES = [
  "Intel", "TSMC", "Samsung", "NVIDIA", "Qualcomm", "AMD", "Broadcom",
  "Texas Instruments", "Micron", "Analog Devices", "MediaTek", "ARM",
  "Synopsys", "Cadence", "Marvell", "NXP Semiconductors", "Infineon",
  "STMicroelectronics", "Apple Silicon", "Western Digital"
];

// ---- COMPANY-WISE PAPERS (sample for a few; rest auto-empty) ----
export const COMPANY_PAPERS = {
  "NVIDIA": [
    { id: 201, subject: "Testing & Verification", tag: "NVIDIA", pages: 13, type: "TEXT",
      title: "NVIDIA — Advanced VLSI / DFT",
      body: `<div class="qbox"><span class="qno">Q1</span><p>Explain fault collapsing. Differentiate equivalence and dominance fault collapsing.</p></div>
      <div class="qbox"><span class="qno">Q2</span><p>Describe MBIST architecture and the March C- algorithm.</p></div>` }
  ],
  "TSMC": [
    { id: 202, subject: "RTL to GDS", tag: "TSMC", pages: 11, type: "TEXT",
      title: "TSMC — Physical Design Round",
      body: `<div class="qbox"><span class="qno">Q1</span><p>Explain the full RTL-to-GDSII flow in order.</p></div>
      <div class="qbox"><span class="qno">Q2</span><p>How do you fix setup and hold violations in physical design?</p></div>` }
  ],
  "Intel": [
    { id: 203, subject: "STA", tag: "Intel", pages: 10, type: "TEXT",
      title: "Intel — STA & Timing Closure",
      body: `<div class="qbox"><span class="qno">Q1</span><p>What is slack? How do you achieve timing closure on a failing path?</p></div>` }
  ],
  "Qualcomm": [
    { id: 204, subject: "Low Power Design", tag: "Qualcomm", pages: 9, type: "TEXT",
      title: "Qualcomm — Low Power Techniques",
      body: `<div class="qbox"><span class="qno">Q1</span><p>Compare clock gating and power gating. When would you use each?</p></div>` }
  ],
};
