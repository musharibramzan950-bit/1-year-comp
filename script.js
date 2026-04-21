// ===== PAGE NAVIGATION =====
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.getElementById('nav-' + page).classList.add('active');
  window.scrollTo(0, 0);
}

function toggleMobileNav() {
  document.getElementById('mobileNav').classList.toggle('open');
}

function openChapter(num) {
  showPage('notes');
  setTimeout(() => loadChapter(num), 50);
}

// ===== CHAPTER NOTES DATA =====
const chapterNotes = {
  1: {
    title: "Chapter 1: Introduction to Information Technology",
    icon: "💡",
    intro: "This chapter covers the fundamentals of computers, IT, types of computers, data processing, and applications in daily life.",
    short: `
      <h3>What is a Computer?</h3>
      <p>A <strong>computer</strong> is an electronic device that accepts data (input), processes it, and produces information (output). The word "computer" is derived from the word <strong>"compute"</strong> — meaning to calculate.</p>
      <div class="key-box"><p>📌 <strong>Definition:</strong> A fast and accurate data processing system that accepts data, performs operations, stores data, and produces results based on step-by-step instructions.</p></div>

      <h3>Types of Computers</h3>
      <ul>
        <li><strong>Electronic Computer</strong> — Built from transistors and circuits; needs electricity.</li>
        <li><strong>Mechanical Computer</strong> — Uses gears and levers; generates its own energy.</li>
        <li><strong>Analog Computer</strong> — Deals with continuously varying quantities (e.g., voltmeter).</li>
        <li><strong>Digital Computer</strong> — Uses binary (0s and 1s); high-speed, programmable.</li>
        <li><strong>General Purpose</strong> — Used for variety of tasks (accounts, data processing).</li>
        <li><strong>Special Purpose</strong> — Built for specific tasks (ATMs, microwaves).</li>
      </ul>

      <h3>Classification by Size</h3>
      <ul>
        <li><strong>Laptop/Notebook</strong> — Portable; uses LCD screen; battery-powered.</li>
        <li><strong>Personal Computer (PC)</strong> — Single-user; Intel-based; MS-Windows.</li>
        <li><strong>Workstation</strong> — Powerful single-user; uses UNIX/Windows NT.</li>
        <li><strong>Minicomputer</strong> — Supports 4–200 users simultaneously.</li>
        <li><strong>Mainframe</strong> — Supports hundreds/thousands of users simultaneously.</li>
        <li><strong>Supercomputer</strong> — Fastest; uses parallelism; 16 GB+ memory.</li>
      </ul>

      <h3>Data Processing Cycle</h3>
      <div class="diagram-box">
        <div class="diagram-title">Data Processing Cycle</div>
        <div class="flow-row">
          <div class="flow-box">INPUT</div>
          <div class="flow-arrow">→</div>
          <div class="flow-box">PROCESS</div>
          <div class="flow-arrow">→</div>
          <div class="flow-box">OUTPUT</div>
          <div class="flow-arrow">→</div>
          <div class="flow-box">STORAGE</div>
        </div>
      </div>

      <h3>Data vs Information</h3>
      <ul>
        <li><strong>Data</strong> — Raw, unprocessed facts, figures, symbols (e.g., 25, "Ali").</li>
        <li><strong>Information</strong> — Processed, organized, meaningful data (e.g., "Ali scored 25/50").</li>
      </ul>

      <h3>Computer Science vs Information Technology</h3>
      <ul>
        <li><strong>Computer Science</strong> — Study of computers including hardware, software, algorithms, AI, programming.</li>
        <li><strong>Information Technology (IT)</strong> — Use of computers to manage information; combination of computer + communication technology.</li>
      </ul>
    `,
    long: `
      <h3>Detailed: Introduction to Computers</h3>
      <p>Computers are found everywhere — in cars, washing machines, banking systems, hospitals, and entertainment. They process all types of data including text, numbers, images, audio, and video.</p>

      <h4>Why Is a Computer So Powerful?</h4>
      <ul>
        <li>Performs the information processing cycle at amazing speed</li>
        <li>High reliability (low failure rate)</li>
        <li>Extremely accurate results</li>
        <li>Stores huge amounts of data</li>
        <li>Can communicate with other computers</li>
      </ul>

      <h3>Applications of Computers</h3>
      <div class="definition-card">
        <div class="def-term">1. Science & Engineering</div>
        <div class="def-text">Used for experiments, weather forecasting, CAD (Computer Aided Design), CAM (Computer Aided Manufacturing), robotics design.</div>
      </div>
      <div class="definition-card">
        <div class="def-term">2. Business</div>
        <div class="def-text">Record keeping, payroll, inventory, invoicing, banking, airline reservations — all use database management systems.</div>
      </div>
      <div class="definition-card">
        <div class="def-term">3. Medicine</div>
        <div class="def-text">Monitoring patient data (pulse, blood pressure), medical research, highly computerized medical equipment.</div>
      </div>
      <div class="definition-card">
        <div class="def-term">4. Education</div>
        <div class="def-text">Online training, digital encyclopedias, creative tools, student engagement through multimedia.</div>
      </div>
      <div class="definition-card">
        <div class="def-term">5. Games & Entertainment</div>
        <div class="def-text">Computer games, movies, advertising, sports analytics.</div>
      </div>

      <h3>Advantages & Disadvantages of IT</h3>
      <h4>Advantages</h4>
      <ul>
        <li><strong>Globalization</strong> — World has become a global village</li>
        <li><strong>Communication</strong> — Cheaper, faster via email/messaging</li>
        <li><strong>Cost effectiveness</strong> — Computerized processes increase productivity</li>
        <li><strong>Cultural bridge</strong> — People from different cultures can connect</li>
        <li><strong>24×7 access</strong> — Businesses open all day globally</li>
        <li><strong>New jobs</strong> — Programmers, web designers, system analysts</li>
      </ul>
      <h4>Disadvantages</h4>
      <ul>
        <li><strong>Unemployment</strong> — Automation reduces lower-level jobs</li>
        <li><strong>Privacy issues</strong> — Cell phone interception, email hacking</li>
        <li><strong>Job insecurity</strong> — Technology changes rapidly</li>
        <li><strong>Cultural dominance</strong> — English dominates digital communication</li>
      </ul>
    `,
    keypoints: `
      <div class="important-box">
        <p>⭐ <strong>Key Points to Remember for Exam:</strong></p>
        <ul>
          <li>"Computer" comes from the word "compute" (to calculate)</li>
          <li>4 operations: Input → Process → Output → Storage</li>
          <li>Data = raw facts; Information = processed data</li>
          <li>Analog computers deal with continuously varying quantities</li>
          <li>Digital computers use binary (0s and 1s)</li>
          <li>Supercomputers are the fastest; use parallelism</li>
          <li>Mainframes support most concurrent users</li>
          <li>IT = Computer Technology + Communication Technology</li>
          <li>CAD = Computer Aided Design; CAM = Computer Aided Manufacturing</li>
        </ul>
      </div>
    `
  },

  2: {
    title: "Chapter 2: History & Development of Computers",
    icon: "📜",
    intro: "This chapter traces the evolution of computers from the Abacus (2500 BC) to modern fifth-generation systems.",
    short: `
      <h3>Early Computing Devices</h3>
      <ul>
        <li><strong>Abacus</strong> (500 B.C.) — First calculator; Chinese invention; used for add/subtract/multiply/divide.</li>
        <li><strong>Analytical Engine</strong> — Designed by <strong>Charles Babbage</strong> (1822–1871); designed to receive instructions from punched cards. He is called the <em>Father of Modern Computers</em>.</li>
        <li><strong>Ada Byron (Ada Lovelace)</strong> — Wrote programs for Babbage's machine; considered the <em>first programmer</em>. The language "Ada" was named after her.</li>
        <li><strong>Herman Hollerith</strong> (1889) — First electrically driven computer for the US Census Bureau. His company eventually became <strong>IBM</strong>. Introduced the 80-column punched card (Hollerith Card).</li>
        <li><strong>ENIAC</strong> — Built by <strong>John Mauchly and J. Presper Eckert</strong> (1945); first large-scale digital computer; weighed 30 tons; used 19,000 vacuum tubes; required 200 kilowatts of power.</li>
      </ul>

      <h3>Three Ages of Computing</h3>
      <ul>
        <li>Dark Ages: 2500 BC – 1890 AD</li>
        <li>Middle Age: 1890 – 1942</li>
        <li>Modern Age: 1942 – Present</li>
      </ul>

      <h3>Five Generations of Computers</h3>
      <div class="table-wrap"><table>
        <tr><th>Gen</th><th>Dates</th><th>Technology</th><th>Key Feature</th></tr>
        <tr><td>1st</td><td>1950–1958</td><td>Vacuum Tubes</td><td>First commercial computers; machine language</td></tr>
        <tr><td>2nd</td><td>1958–1964</td><td>Transistors</td><td>Cheaper, smaller; assembly language invented</td></tr>
        <tr><td>3rd</td><td>1964–1971</td><td>Integrated Circuits (IC)</td><td>Minicomputers; OS and high-level languages</td></tr>
        <tr><td>4th</td><td>1971–199?</td><td>LSI & VLSI</td><td>Personal computers; networking; 4GL languages</td></tr>
        <tr><td>5th</td><td>199?–present</td><td>AI & Parallel Processing</td><td>Voice recognition; expert systems; portable</td></tr>
      </table></div>
    `,
    long: `
      <h3>Detailed History</h3>
      <p>The development of computers spans over 4000 years, from mechanical tools to intelligent systems.</p>

      <h4>Key Inventors</h4>
      <div class="definition-card">
        <div class="def-term">Charles Babbage (1791–1871)</div>
        <div class="def-text">Designed the Analytical Engine — first mechanical computer. It was designed to receive instructions from punched cards and is the conceptual foundation of all modern computers.</div>
      </div>
      <div class="definition-card">
        <div class="def-term">Ada Lovelace</div>
        <div class="def-text">Daughter of poet Lord Byron. Met Babbage and wrote complex mathematical programs for his machine — considered the world's first computer programmer. The U.S. DoD named the Ada programming language after her (1980).</div>
      </div>
      <div class="definition-card">
        <div class="def-term">John von Neumann</div>
        <div class="def-text">Developed the stored-program concept — the idea of storing programs in the computer's memory alongside data, which is the basis for all modern computers.</div>
      </div>
      <div class="definition-card">
        <div class="def-term">Claude Shannon</div>
        <div class="def-text">Proposed using switching circuits to implement binary arithmetic — the foundation of all digital logic.</div>
      </div>

      <h3>Generation Details</h3>
      <h4>1st Generation (1950–1958) — Vacuum Tubes</h4>
      <ul>
        <li>Used vacuum tube technology</li>
        <li>Punched cards for input; tape/paper for output</li>
        <li>Machine language for programming</li>
        <li>Magnetic tapes and drums for storage</li>
      </ul>

      <h4>2nd Generation (1958–1964) — Transistors</h4>
      <ul>
        <li>Vacuum tubes replaced by transistors (smaller, cheaper)</li>
        <li>Assembly language replaced machine language</li>
        <li>Concept of stored programs emerged</li>
        <li>High-level languages invented</li>
      </ul>

      <h4>3rd Generation (1964–1971) — Integrated Circuits</h4>
      <ul>
        <li>Use of Integrated Circuits (ICs)</li>
        <li>Massive increase in speed; huge reduction in size</li>
        <li>Operating systems developed</li>
        <li>New higher-level programming languages</li>
      </ul>

      <h4>4th Generation (1971–?) — VLSI/LSI</h4>
      <ul>
        <li>Very Large Scale Integration (VLSI)</li>
        <li>Invention of microcomputers and Personal Computers</li>
        <li>Networking becomes common</li>
        <li>Fourth Generation Languages (4GL)</li>
      </ul>

      <h4>5th Generation (Present/Future) — AI</h4>
      <ul>
        <li>Artificial Intelligence (AI) and Expert Systems</li>
        <li>Parallel processing — many CPUs working as one</li>
        <li>Voice recognition; natural language processing</li>
        <li>Superconductor technology for faster information flow</li>
      </ul>
    `,
    keypoints: `
      <div class="important-box">
        <p>⭐ <strong>Key Points to Remember:</strong></p>
        <ul>
          <li>Abacus = first calculator (500 BC, Chinese)</li>
          <li>Charles Babbage = Father of Modern Computers (Analytical Engine)</li>
          <li>Ada Lovelace = First Programmer</li>
          <li>Herman Hollerith → tabulating machine → IBM</li>
          <li>ENIAC (1945) = first large digital computer; 30 tons; 19,000 vacuum tubes</li>
          <li>1st Gen: Vacuum Tubes | 2nd Gen: Transistors</li>
          <li>3rd Gen: Integrated Circuits | 4th Gen: VLSI/LSI</li>
          <li>5th Gen: AI + Parallel Processing</li>
          <li>John von Neumann: Stored Program Concept</li>
          <li>Claude Shannon: Binary switching circuits</li>
        </ul>
      </div>
    `
  },

  3: {
    title: "Chapter 3: Digital Computer Systems",
    icon: "🖥️",
    intro: "This chapter covers the internal hardware components of a computer — CPU, memory, motherboard, bus systems, and processing details.",
    short: `
      <h3>Four Major Components</h3>
      <ul>
        <li><strong>CPU</strong> — The "brain" of the computer; controls and processes everything</li>
        <li><strong>Input Units</strong> — Keyboard, mouse; interface between human and computer</li>
        <li><strong>Output Units</strong> — Monitor, printer; display results to the user</li>
        <li><strong>Primary Memory</strong> — RAM and ROM; stores programs and data</li>
      </ul>

      <h3>CPU — Central Processing Unit</h3>
      <div class="diagram-box">
        <div class="diagram-title">CPU Components</div>
        <div class="cpu-diagram">
          <div class="cpu-box"><div class="cpu-label">Input</div><div class="cpu-name">Keyboard / Mouse</div></div>
          <div class="cpu-box main"><div class="cpu-label">CPU</div><div class="cpu-name accent">Control Unit<br>ALU<br>Registers</div></div>
          <div class="cpu-box"><div class="cpu-label">Output</div><div class="cpu-name">Monitor / Printer</div></div>
          <div class="cpu-box"><div class="cpu-label">Memory</div><div class="cpu-name">RAM / ROM</div></div>
          <div class="cpu-box"><div class="cpu-label">Storage</div><div class="cpu-name">HDD / SSD</div></div>
        </div>
      </div>

      <h4>Control Unit (CU)</h4>
      <p>Executes instructions; sends/receives control signals; directs the entire computer system.</p>

      <h4>Arithmetic & Logic Unit (ALU)</h4>
      <ul>
        <li><strong>Arithmetic Unit</strong> — Handles arithmetic calculations (+, -, ×, ÷)</li>
        <li><strong>Logic Unit</strong> — Performs comparisons (if A > B)</li>
      </ul>

      <h4>Registers (key ones)</h4>
      <ul>
        <li><strong>MAR</strong> — Memory Address Register: holds address of memory location</li>
        <li><strong>MDR</strong> — Memory Data Register: holds data read from/written to memory</li>
        <li><strong>PC</strong> — Program Counter: address of next instruction</li>
        <li><strong>IR</strong> — Instruction Register: current instruction being executed</li>
        <li><strong>Accumulator</strong> — Stores result of ALU operations</li>
        <li><strong>MBR</strong> — Memory Buffer Register: interface between CPU and RAM</li>
      </ul>

      <h3>Machine Cycle (Execution Cycle)</h3>
      <div class="diagram-box">
        <div class="flow-row">
          <div class="flow-box">FETCH</div>
          <div class="flow-arrow">→</div>
          <div class="flow-box">DECODE</div>
          <div class="flow-arrow">→</div>
          <div class="flow-box">EXECUTE</div>
          <div class="flow-arrow">→</div>
          <div class="flow-box">STORE</div>
        </div>
      </div>

      <h3>Memory Types</h3>
      <h4>RAM (Random Access Memory)</h4>
      <ul>
        <li>Temporary storage; <strong>volatile</strong> (data lost on power off)</li>
        <li>Can be read/written in any order</li>
        <li>Types: <strong>Static RAM (SRAM)</strong> — faster, expensive | <strong>Dynamic RAM (DRAM)</strong> — refreshed 1000× per second</li>
      </ul>

      <h4>ROM (Read Only Memory)</h4>
      <ul>
        <li><strong>Non-volatile</strong> — retains data when power off</li>
        <li>Fixed at manufacture time; stores bootstrap loader</li>
        <li>Types: <strong>PROM</strong> (programmable once), <strong>EPROM</strong> (erasable with UV light)</li>
      </ul>

      <h4>Cache Memory</h4>
      <p>Extremely fast memory between CPU and RAM. L1 (256KB in CPU), L2 (512KB–1024KB on motherboard).</p>

      <h3>Clock Speed & Bus</h3>
      <ul>
        <li>Speed measured in <strong>MHz</strong> (millions of cycles/sec) or <strong>GHz</strong></li>
        <li><strong>MIPS</strong> — Millions of Instructions Per Second</li>
        <li><strong>Bus</strong> — Group of parallel conductors connecting components</li>
        <li><strong>Data Bus</strong> — Transfers data | <strong>Address Bus</strong> — Transfers memory addresses | <strong>Control Bus</strong> — Control signals</li>
        <li><strong>CISC</strong> — Complex Instruction Set Computing</li>
        <li><strong>RISC</strong> — Reduced Instruction Set Computing</li>
      </ul>
    `,
    long: `
      <h3>Motherboard</h3>
      <p>The main circuit board inside the computer case. A large rectangular board with integrated circuitry connecting all components including CPU, RAM, disk drives, and peripheral ports.</p>
      <p>Components on the motherboard:</p>
      <ul>
        <li>CPU (with heat sink and fan)</li>
        <li>Chip set (mediates communication between CPU and other components)</li>
        <li>RAM (random-access memory)</li>
        <li>BIOS (Basic Input Output System — handles startup routine)</li>
        <li>Internal buses (connect CPU to components and expansion cards)</li>
      </ul>

      <h3>Detailed Bus Types</h3>
      <div class="definition-card">
        <div class="def-term">Internal Bus</div>
        <div class="def-text">Inside the processor — moves data, addresses, instructions between registers and internal units.</div>
      </div>
      <div class="definition-card">
        <div class="def-term">External Bus</div>
        <div class="def-text">Outside the processor (inside computer) — moves data between major components including expansion cards.</div>
      </div>
      <div class="definition-card">
        <div class="def-term">Data Bus</div>
        <div class="def-text">Transfers actual data. 16-bit bus can transmit 16 bits; 32-bit can transmit 32 bits.</div>
      </div>
      <div class="definition-card">
        <div class="def-term">Address Bus</div>
        <div class="def-text">Transfers information about WHERE the data should go.</div>
      </div>
      <div class="definition-card">
        <div class="def-term">Control Bus</div>
        <div class="def-text">A set of control signals for timing and coordination.</div>
      </div>

      <h3>Factors Affecting Processing Speed</h3>
      <ul>
        <li>Clock rate of CPU</li>
        <li>Computer word size</li>
        <li>Bus speed</li>
        <li>Main memory size</li>
        <li>Cache memory size</li>
        <li>Instruction set complexity</li>
        <li>Number of processing units</li>
        <li>Pipelining</li>
      </ul>

      <h3>DRAM Types</h3>
      <ul>
        <li><strong>SDRAM</strong> — Synchronous DRAM; works in sync with internal clock</li>
        <li><strong>DDR SDRAM</strong> — Double Data Rate; newer and faster</li>
        <li>Access time: 60–70 nanoseconds</li>
      </ul>
    `,
    keypoints: `
      <div class="important-box">
        <p>⭐ <strong>Key Points:</strong></p>
        <ul>
          <li>CPU = Control Unit + ALU + Registers</li>
          <li>Machine Cycle = Fetch → Decode → Execute → Store</li>
          <li>RAM is Volatile (data lost on power off)</li>
          <li>ROM is Non-Volatile (data retained)</li>
          <li>EPROM erased with UV (ultraviolet) light</li>
          <li>Cache = L1 (256KB in CPU) + L2 (512KB–1024KB on board)</li>
          <li>MIPS = Millions of Instructions Per Second</li>
          <li>CISC = Complex Instruction Set | RISC = Reduced Instruction Set</li>
          <li>MAR = Memory Address Register | MDR = Memory Data Register</li>
          <li>PC = Program Counter | IR = Instruction Register</li>
          <li>Accumulator stores results of ALU operations</li>
        </ul>
      </div>
    `
  },

  4: {
    title: "Chapter 4: Input/Output Devices",
    icon: "⌨️",
    intro: "This chapter covers all input and output devices — how data enters and exits the computer system.",
    short: `
      <h3>Input Devices</h3>
      <p>Devices that bring information INTO a computer. The process of converting visual/audio data to binary is called <strong>Digitizing</strong>.</p>

      <h4>Keyboard</h4>
      <p>Most common input device. QWERTY layout. Contains special keys (Esc, Ctrl, Alt), function keys (F1–F12), numeric keypad, and navigation keys.</p>

      <h4>Mouse</h4>
      <p>Translates movement on desktop into cursor movement on screen. Has primary (left) and secondary (right) buttons. Some have scroll wheel.</p>

      <h4>Other Pointing Devices</h4>
      <ul>
        <li><strong>Tracker Ball</strong> — Upside-down mouse; less desk space required</li>
        <li><strong>Touch Pad</strong> — Common on laptops; finger/stylus movement</li>
        <li><strong>Joystick</strong> — Used for games and medical scanners</li>
        <li><strong>Light Pen</strong> — Touched against screen; used with design software</li>
        <li><strong>Touch Screen</strong> — Sensitive to touch; used in banks/shops/ATMs</li>
      </ul>

      <h4>Scanning/Reader Devices</h4>
      <ul>
        <li><strong>Magnetic Strip Reader</strong> — Reads credit/debit card data (EPOS)</li>
        <li><strong>Barcode Reader</strong> — Reads lines representing numbers in shops/libraries using laser</li>
        <li><strong>OCR</strong> (Optical Character Recognition) — Converts scanned text to ASCII; can confuse S/5, B/8</li>
        <li><strong>MICR</strong> (Magnetic Ink Character Recognition) — Used in bank cheques</li>
        <li><strong>OMR</strong> (Optical Mark Recognition) — Reads marks on forms (MCQ sheets, lottery cards)</li>
      </ul>

      <h4>Digital Imaging Devices</h4>
      <ul>
        <li><strong>Scanner</strong> — Converts text/images to digital signals</li>
        <li><strong>Digital Camera</strong> — Converts light to digital; each picture split into pixels</li>
        <li><strong>Web Cam</strong> — Small digital camera; used for video conferencing</li>
        <li><strong>Video Digitizer</strong> — Converts analog video signal to digital</li>
      </ul>

      <h3>Output Devices</h3>
      <h4>Monitor</h4>
      <ul>
        <li><strong>CRT Monitor</strong> — Cathode Ray Tube; uses electron beam; heavy; accurate colors</li>
        <li><strong>LCD/Flat Panel</strong> — Liquid Crystal Display; thin, lightweight, less power</li>
        <li>Resolution = max pixels (e.g., 1024×768)</li>
        <li>Dot pitch (.28mm is standard — smaller = sharper image)</li>
      </ul>

      <h4>Printers</h4>
      <ul>
        <li><strong>Inkjet Printer</strong> — Sprays ink droplets; 4 colors (CMYK); cheap to buy but expensive to run</li>
        <li><strong>Laser Printer</strong> — Uses photosensitive drum + toner; monochrome or color; measured in DPI and PPM; higher quality</li>
        <li><strong>Dot Matrix</strong> — Impact; uses pins + ink ribbon; noisy; 9–24 pins; can print multi-layer forms</li>
        <li><strong>Line Printer</strong> — Prints one full line at a time; 600–1200 LPM; high speed</li>
      </ul>

      <h4>Plotter</h4>
      <p>Creates hard copy using pens; draws images using straight lines; used in engineering applications.</p>

      <h4>Projector</h4>
      <p>Projects computer screen onto flat surface; used in meetings and presentations.</p>
    `,
    long: `
      <h3>Input Device Classification</h3>
      <p>Input devices can be classified as:</p>
      <ul>
        <li><strong>Character Device</strong> — Inputs/outputs in stream of characters (serial or parallel)</li>
        <li><strong>Block Device</strong> — Moves large blocks of data at once</li>
      </ul>

      <h3>Video Display Adapter (Graphics Card)</h3>
      <p>The video card or graphics card connects the main board to the monitor. Key elements:</p>
      <ul>
        <li><strong>Resolution</strong> — 640×480 (VGA), 800×600, 1024×768, 1280×1024 (SVGA)</li>
        <li><strong>Color Depth</strong> — 4 bits = 16 colors; 8 bits = 256 colors; 16 bits = 32K colors; 24 bits = 16 million (True Color)</li>
        <li><strong>Refresh Rate</strong> — Typical requirement: 70Hz (times screen redrawn per second)</li>
        <li><strong>Accelerator Chip</strong> — Handles graphics without CPU intervention</li>
      </ul>

      <h3>Detailed Printer Comparison</h3>
      <div class="table-wrap"><table>
        <tr><th>Type</th><th>Technology</th><th>Speed</th><th>Quality</th><th>Use</th></tr>
        <tr><td>Inkjet</td><td>Ink droplets (CMYK)</td><td>Low</td><td>Good color</td><td>Home</td></tr>
        <tr><td>Laser</td><td>Drum + toner</td><td>4–20 PPM</td><td>300–1200 DPI</td><td>Office</td></tr>
        <tr><td>Dot Matrix</td><td>Pins + ribbon (impact)</td><td>1–6 PPM</td><td>9–24 pins</td><td>Multi-layer forms</td></tr>
        <tr><td>Line Printer</td><td>Impact (full line)</td><td>600–1200 LPM</td><td>Low</td><td>Mainframes</td></tr>
      </table></div>

      <h3>Ports & Device Drivers</h3>
      <ul>
        <li><strong>Port</strong> — Pathway for data between computer and external devices</li>
        <li><strong>SCSI, USB</strong> — Multiple peripheral devices (chain)</li>
        <li><strong>RS-232, IDE</strong> — Individual peripheral devices</li>
        <li><strong>Device Driver</strong> — Software allowing OS to communicate with a hardware device</li>
      </ul>

      <h3>EPOS & EFTPOS</h3>
      <ul>
        <li><strong>EPOS</strong> — Electronic Point of Sale</li>
        <li><strong>EFTPOS</strong> — Electronic Fund Transfer at Point of Sale</li>
        <li>Connected via secure Internet to banks and credit card companies</li>
        <li>Faster than cheques; more secure than cash</li>
      </ul>
    `,
    keypoints: `
      <div class="important-box">
        <p>⭐ <strong>Key Points:</strong></p>
        <ul>
          <li>Digitizing = converting visual/audio to binary</li>
          <li>QWERTY keyboard = top row letters spell Q-W-E-R-T-Y</li>
          <li>OCR can confuse S/5, B/8</li>
          <li>MICR used in bank cheques</li>
          <li>OMR used for MCQ answer sheets and lottery cards</li>
          <li>CRT = Cathode Ray Tube (old, heavy monitors)</li>
          <li>LCD = Liquid Crystal Display (flat, light, less power)</li>
          <li>Standard dot pitch = .28mm (smaller = better)</li>
          <li>Laser printer quality measured in DPI (dots per inch)</li>
          <li>Dot matrix printers are noisy but print multi-layer forms</li>
          <li>Plotter draws using straight lines and pens</li>
          <li>Inkjet uses 4 colors: Cyan, Yellow, Magenta, Black (CMYK)</li>
          <li>True Color = 24-bit = 16 million colors</li>
        </ul>
      </div>
    `
  },

  5: {
    title: "Chapter 5: Storage Devices",
    icon: "💾",
    intro: "This chapter covers all secondary storage technologies — magnetic, optical, and solid-state storage systems.",
    short: `
      <h3>Storage Devices Overview</h3>
      <p>Storage (secondary) devices hold data permanently even when the computer is off. Two operations: <strong>Reading</strong> and <strong>Writing</strong>.</p>

      <h3>Basic Storage Technologies</h3>
      <ul>
        <li><strong>Electronic/Solid-state</strong> — Most expensive; uses flip-flop circuits (0/1)</li>
        <li><strong>Magnetic</strong> — Magnetic spots on disk (0s and 1s); uses read/write heads</li>
        <li><strong>Optical</strong> — Lasers burn pits and lands; pit = 1, no pit = 0</li>
      </ul>

      <h3>Magnetic Storage</h3>
      <h4>Floppy Disk</h4>
      <ul>
        <li>3.5" floppy = 1.44 MB capacity</li>
        <li>Spins at 300 RPM; 0.2 second to find data</li>
        <li>Not widely used today (legacy drive)</li>
      </ul>

      <h4>Hard Disk Drive (HDD)</h4>
      <ul>
        <li>Primary storage device; metal platters permanently sealed</li>
        <li>Organized into Tracks → Sectors (512 bytes each)</li>
        <li>Spins at 5,400–15,000 RPM; data found in 9.5ms or less</li>
        <li>Capacity: 40 GB+</li>
        <li>Can be Internal, External, Portable, or Pocket</li>
      </ul>

      <h3>Optical Storage</h3>
      <h4>CD (Compact Disc)</h4>
      <ul>
        <li>650 MB to 1 GB; uses infrared laser</li>
        <li>CD-ROM (read only), CD-R (write once), CD-RW (rewritable)</li>
      </ul>

      <h4>DVD (Digital Versatile Disc)</h4>
      <ul>
        <li>Stores more than CD; uses red laser</li>
        <li>DVD-ROM, DVD+R/-R, DVD+RW/-RW, DVD-RAM</li>
      </ul>

      <h3>Other Storage</h3>
      <ul>
        <li><strong>Flash Memory Cards</strong> — CompactFlash, SD, SDHC, MMC; used in cameras and laptops</li>
        <li><strong>USB Flash Drive</strong> — Combination of RAM and ROM; portable; thumb drives; long-term updateable</li>
        <li><strong>Magnetic Tape</strong> — Sequential access only; primarily for backup/archival</li>
        <li><strong>Smart Card</strong> — Credit card with chip; ~64KB; stores digital cash or biometric data</li>
        <li><strong>Solid-State Disk (SSD)</strong> — Uses flash memory; extremely fast; volatile without battery backup</li>
        <li><strong>RAID</strong> — Redundant Arrays of Independent Discs; data stored on 2+ hard drives; fault tolerance</li>
      </ul>

      <h3>Access Types</h3>
      <ul>
        <li><strong>Sequential Access</strong> — Data accessed in order (magnetic tape)</li>
        <li><strong>Random Access</strong> — Any location accessed at any time in same time (HDD, RAM)</li>
      </ul>
    `,
    long: `
      <h3>Key Characteristics of Storage Devices</h3>
      <ul>
        <li><strong>Speed and Access Time</strong></li>
        <li><strong>Cost / Removable vs Non-removable</strong></li>
        <li><strong>Capacity</strong></li>
        <li><strong>Type of Access</strong> (sequential or random)</li>
      </ul>

      <h3>Optical Technology Deep Dive</h3>
      <p>Optical discs store data using laser beams. They use a single grooved spiral track (unlike magnetic discs with concentric tracks).</p>
      <ul>
        <li>Pits and lands represent data</li>
        <li>Transition between pit and land = 1; no transition = 0</li>
        <li>Burning = recording data onto optical disc</li>
        <li>CD uses infrared laser; DVD uses red laser</li>
      </ul>

      <h3>File Systems</h3>
      <ul>
        <li><strong>FAT</strong> — File Allocation Table (older)</li>
        <li><strong>FAT32</strong> — Improved version</li>
        <li><strong>NTFS</strong> — New Technology File System; used in modern Windows</li>
      </ul>

      <h3>Partitioning</h3>
      <p>Divides physical capacity of a single drive into separate logical drives. Used to:</p>
      <ul>
        <li>Install more than one operating system</li>
        <li>Create a recovery partition</li>
        <li>Increase efficiency with smaller cluster sizes</li>
      </ul>

      <h3>Remote Storage</h3>
      <ul>
        <li><strong>Network Storage</strong> — Accessible through local network</li>
        <li><strong>Online Storage</strong> — Accessed via the Internet (Cloud)</li>
      </ul>
    `,
    keypoints: `
      <div class="important-box">
        <p>⭐ <strong>Key Points:</strong></p>
        <ul>
          <li>3 storage technologies: Electronic, Magnetic, Optical</li>
          <li>Floppy = 1.44 MB | CD = 650 MB–1 GB</li>
          <li>HDD spins at 5,400–15,000 RPM</li>
          <li>CD pits = laser holes; pit = 1, no pit = 0</li>
          <li>CD-ROM = read only | CD-R = write once | CD-RW = rewritable</li>
          <li>Magnetic tape = sequential access; used for backup</li>
          <li>USB Flash Drive = thumb drive = jump drive</li>
          <li>RAID = Redundant Arrays of Independent Discs</li>
          <li>SSD uses flash memory (no moving parts)</li>
          <li>Sequential access = tape | Random access = HDD, RAM</li>
          <li>File systems: FAT, FAT32, NTFS</li>
        </ul>
      </div>
    `
  },

  6: {
    title: "Chapter 6: Computer Software",
    icon: "🧩",
    intro: "This chapter explains types of software — system software, programming software, and application software — along with operating systems and programming languages.",
    short: `
      <h3>What is Software?</h3>
      <p>A collection of computer programs providing instructions for telling a computer what to do. Software "cannot be touched" (contrast with hardware).</p>

      <h3>Three Types of Software</h3>
      <div class="diagram-box">
        <div class="flow-row">
          <div class="flow-box">System Software</div>
          <div class="flow-box">Programming Software</div>
          <div class="flow-box">Application Software</div>
        </div>
      </div>

      <h3>System Software</h3>
      <p>Provides basic functions; helps run hardware. Includes:</p>
      <ul>
        <li><strong>Device Drivers</strong> — Allow OS to communicate with hardware</li>
        <li><strong>Operating System</strong> — Most important system software</li>
        <li><strong>Utility Software</strong> — Analyzes, optimizes, or maintains computer</li>
      </ul>

      <h4>Operating System Types</h4>
      <ul>
        <li><strong>Multi-user</strong> — Multiple users simultaneously</li>
        <li><strong>Single-user</strong> — One user at a time</li>
        <li><strong>Multiprocessing</strong> — Program on more than one CPU</li>
        <li><strong>Multitasking</strong> — Multiple programs run concurrently</li>
        <li><strong>Multithreading</strong> — Parts of one program run concurrently</li>
        <li><strong>Real-time</strong> — Responds instantly to input</li>
        <li><strong>Distributed</strong> — Manages group of independent computers as one</li>
        <li><strong>Embedded</strong> — Designed for embedded systems (ATMs, cars)</li>
      </ul>

      <h4>User Interface Types</h4>
      <ul>
        <li><strong>CLI (Command-Line)</strong> — Text commands; e.g., DOS, Unix</li>
        <li><strong>GUI (Graphical User Interface)</strong> — Icons and menus; e.g., Windows, macOS</li>
      </ul>

      <h3>Programming Languages</h3>
      <div class="table-wrap"><table>
        <tr><th>Generation</th><th>Type</th><th>Example</th></tr>
        <tr><td>1st</td><td>Machine Language</td><td>Binary (0s and 1s)</td></tr>
        <tr><td>2nd</td><td>Assembly Language</td><td>MOV, ADD, SUB mnemonics</td></tr>
        <tr><td>3rd</td><td>High-Level Languages</td><td>C, BASIC, Pascal, COBOL</td></tr>
        <tr><td>4th</td><td>Non-Procedural / 4GL</td><td>SQL, Query Languages</td></tr>
        <tr><td>5th</td><td>Natural / OOP Languages</td><td>Java, Python, C++</td></tr>
      </table></div>

      <h3>Language Translators</h3>
      <ul>
        <li><strong>Assembler</strong> — Translates Assembly language to machine code (one line = one binary instruction)</li>
        <li><strong>Compiler</strong> — Translates entire high-level program to machine code at once; creates executable</li>
        <li><strong>Interpreter</strong> — Translates one statement at a time; stops at first error</li>
      </ul>
    `,
    long: `
      <h3>Operating System Functions</h3>
      <ul>
        <li>Perform common hardware functions</li>
        <li>Provide a user interface (CLI or GUI)</li>
        <li>Provide hardware independence</li>
        <li>Manage system memory</li>
        <li>Provide networking capability</li>
        <li>Control access to system resources</li>
        <li>Manage files</li>
        <li>Handle I/O operations</li>
        <li>Program execution</li>
        <li>Information and resource protection</li>
      </ul>

      <h3>Popular Operating Systems</h3>
      <ul>
        <li><strong>Windows XP Pro</strong> — Business workstations; joins corporate domain</li>
        <li><strong>Windows XP Home</strong> — Home use only</li>
        <li><strong>MS-DOS</strong> — Text-based; IBM PC compatible; used 1980s–mid 1990s</li>
        <li><strong>Unix</strong> — Primarily server use; complex to learn</li>
        <li><strong>Linux</strong> — Similar to Unix; free; open source</li>
        <li><strong>Apple Macintosh</strong> — Stable; good GUI; only on Apple hardware</li>
      </ul>

      <h3>Utility Software Categories</h3>
      <ul>
        <li>Anti-virus utilities</li>
        <li>Backup utilities</li>
        <li>Data compression utilities</li>
        <li>Disk checkers</li>
        <li>Disk cleaners</li>
        <li>Disk defragmenters — detects fragmented files and consolidates them</li>
        <li>Disk partition utilities</li>
        <li>File managers</li>
        <li>Cryptographic utilities — encrypt/decrypt data</li>
        <li>Network utilities</li>
        <li>Registry cleaners</li>
        <li>Screensavers</li>
      </ul>

      <h3>Application Software Examples</h3>
      <h4>Word Processing (MS Word)</h4>
      <p>Create documents, letters, memos. Features: spell check, grammar check, cut/paste, formatting, mail merge, tables, headers/footers, macros.</p>

      <h4>Spreadsheet (MS Excel)</h4>
      <p>Numerical calculations, "what-if" analysis, charts. Rows and columns; each cell has value or formula. Auto-recalculates on change.</p>

      <h4>Microsoft Office Suite</h4>
      <p>Word, Excel, PowerPoint, Access, Outlook, Publisher — all working together.</p>
    `,
    keypoints: `
      <div class="important-box">
        <p>⭐ <strong>Key Points:</strong></p>
        <ul>
          <li>3 types: System | Programming | Application Software</li>
          <li>OS is the most important type of system software</li>
          <li>CLI = Command-Line (DOS, Unix) | GUI = Graphical (Windows)</li>
          <li>Machine Language = 1st Gen = binary only</li>
          <li>Assembly Language = 2nd Gen = mnemonics</li>
          <li>Compiler = whole program at once</li>
          <li>Interpreter = one statement at a time; stops at first error</li>
          <li>Assembler = translates assembly to machine code</li>
          <li>Defragmenter = consolidates fragmented files on hard disk</li>
          <li>High-level languages must be compiled/interpreted to run</li>
          <li>OS acts as intermediary between hardware and application</li>
        </ul>
      </div>
    `
  },

  7: {
    title: "Chapter 7: Data Representation",
    icon: "🔢",
    intro: "This chapter explains how computers store and represent all types of data using binary numbers — bits, bytes, and character codes.",
    short: `
      <h3>Data Representation Basics</h3>
      <p>ALL types of information in a computer are stored as a sequence of <strong>0s and 1s</strong> (binary).</p>

      <h3>Units of Data</h3>
      <div class="definition-card">
        <div class="def-term">Bit (Binary Digit)</div>
        <div class="def-text">Smallest unit of data. Can hold only 0 or 1. Represents OFF or ON.</div>
      </div>
      <div class="definition-card">
        <div class="def-term">Nibble</div>
        <div class="def-text">4 bits together. Can represent 16 distinct values (0–9, A–F in hexadecimal).</div>
      </div>
      <div class="definition-card">
        <div class="def-term">Byte</div>
        <div class="def-text">8 bits = 1 byte. Smallest addressable unit. Contains exactly 2 nibbles. Bit 0 = least significant; Bit 7 = most significant.</div>
      </div>
      <div class="definition-card">
        <div class="def-term">Word</div>
        <div class="def-text">16 bits = 2 bytes = 1 word. Contains a low-order byte (bits 0–7) and high-order byte (bits 8–15).</div>
      </div>

      <h3>Memory Storage Units</h3>
      <div class="table-wrap"><table>
        <tr><th>Unit</th><th>Equivalent</th></tr>
        <tr><td>1 Kilobyte (KB)</td><td>1,024 bytes</td></tr>
        <tr><td>1 Megabyte (MB)</td><td>1,024 KB = 1,048,576 bytes</td></tr>
        <tr><td>1 Gigabyte (GB)</td><td>1,024 MB</td></tr>
        <tr><td>1 Terabyte (TB)</td><td>1,024 GB</td></tr>
        <tr><td>1 Petabyte (PB)</td><td>1,024 TB</td></tr>
      </table></div>

      <h3>Codes for Data Representation</h3>
      <h4>BCD (Binary Coded Decimal)</h4>
      <p>Represents each decimal digit (0–9) using 4 bits.</p>
      <div class="table-wrap"><table>
        <tr><th>Decimal</th><th>BCD (8421)</th></tr>
        <tr><td>0</td><td>0000</td></tr>
        <tr><td>1</td><td>0001</td></tr>
        <tr><td>5</td><td>0101</td></tr>
        <tr><td>9</td><td>1001</td></tr>
      </table></div>
      <p><strong>EBCDIC</strong> = Extended Binary-Coded Decimal Interchange Code (8-bit version of BCD, introduced 1964 by IBM).</p>

      <h4>ASCII (American Standard Code for Information Interchange)</h4>
      <ul>
        <li>Most widely used code; defines 128 characters (0–127)</li>
        <li>"A" = 65, "B" = 66, "a" = 97, "b" = 98</li>
        <li>1 byte per character; 128 standard + 128 non-standard = 256 total</li>
        <li>33 non-printing control characters + 95 printable characters</li>
      </ul>

      <h4>Unicode</h4>
      <ul>
        <li>16-bit system; can encode characters of EVERY language in the world</li>
        <li>Used in Java and many modern operating systems</li>
        <li>First part = Western alphabets (English, Greek, Russian)</li>
      </ul>
    `,
    long: `
      <h3>Why Binary?</h3>
      <p>Computers use binary (base-2) because electronic circuits can only be in two states: ON (1) or OFF (0). This makes it simple to implement with transistors and logic gates.</p>

      <h3>Byte Structure</h3>
      <p>The 8 bits in a byte are numbered 0 to 7:</p>
      <ul>
        <li>Bit 0 = Least Significant Bit (LSB) — rightmost</li>
        <li>Bit 7 = Most Significant Bit (MSB) — leftmost</li>
        <li>A byte contains exactly 2 nibbles (4+4 bits)</li>
      </ul>

      <h3>Character Encoding Comparison</h3>
      <div class="table-wrap"><table>
        <tr><th>Code</th><th>Bits</th><th>Characters</th><th>Use</th></tr>
        <tr><td>BCD</td><td>4</td><td>10 (0–9)</td><td>Decimal digits only</td></tr>
        <tr><td>EBCDIC</td><td>8</td><td>256</td><td>IBM mainframes</td></tr>
        <tr><td>ASCII</td><td>7/8</td><td>128/256</td><td>Standard computers</td></tr>
        <tr><td>Unicode</td><td>16</td><td>65,536+</td><td>All world languages</td></tr>
      </table></div>

      <h3>Practical Examples of ASCII</h3>
      <ul>
        <li>'A' = 65, 'Z' = 90 (uppercase letters: 65–90)</li>
        <li>'a' = 97, 'z' = 122 (lowercase letters: 97–122)</li>
        <li>'0' = 48, '9' = 57 (digits: 48–57)</li>
        <li>Space = 32</li>
      </ul>
    `,
    keypoints: `
      <div class="important-box">
        <p>⭐ <strong>Key Points:</strong></p>
        <ul>
          <li>Bit = 1 binary digit (0 or 1)</li>
          <li>Nibble = 4 bits | Byte = 8 bits | Word = 16 bits</li>
          <li>1 KB = 1,024 bytes | 1 MB = 1,024 KB | 1 GB = 1,024 MB | 1 TB = 1,024 GB</li>
          <li>BCD uses 4 bits for each decimal digit (0–9)</li>
          <li>EBCDIC = 8-bit extension of BCD (IBM, 1964)</li>
          <li>ASCII = 7-bit/8-bit; 128 standard characters; 'A' = 65</li>
          <li>Unicode = 16-bit; supports ALL world languages</li>
          <li>All data in computer stored as 0s and 1s</li>
          <li>MSB = Most Significant Bit (bit 7) | LSB = Least Significant Bit (bit 0)</li>
        </ul>
      </div>
    `
  },

  8: {
    title: "Chapter 8: Data Communication",
    icon: "📡",
    intro: "This chapter covers how data is transmitted between computers — signals, modes, media, and devices like modems.",
    short: `
      <h3>What is Data Communication?</h3>
      <p>Transmission of digital signals over a communication channel between sender and receiver computers. Possible via wired and wireless connectivity.</p>

      <h3>5 Components of Data Communication</h3>
      <div class="table-wrap"><table>
        <tr><th>Component</th><th>Role</th><th>Example</th></tr>
        <tr><td>Transmitter</td><td>Sends the message</td><td>Computer/Workstation</td></tr>
        <tr><td>Receiver</td><td>Receives the message</td><td>Computer/Server</td></tr>
        <tr><td>Medium</td><td>Channel for transmission</td><td>Cable, Radio waves, Fiber</td></tr>
        <tr><td>Message</td><td>Information being sent</td><td>Video, Text, Audio</td></tr>
        <tr><td>Protocol</td><td>Rules guiding data transmission</td><td>TCP/IP</td></tr>
      </table></div>

      <h3>Transmission Modes</h3>
      <ul>
        <li><strong>Simplex</strong> — One direction only (e.g., mouse to computer, printer from PC)</li>
        <li><strong>Half-Duplex</strong> — Two directions but NOT simultaneously (one at a time)</li>
        <li><strong>Full-Duplex</strong> — Both directions simultaneously (e.g., telephone)</li>
      </ul>

      <h3>Analog vs Digital Signals</h3>
      <ul>
        <li><strong>Analog</strong> — Continuously varying; hard to remove noise; lower quality</li>
        <li><strong>Digital</strong> — Binary pulses (0/1); noise doesn't degrade quality; 2 advantages: no degradation over time + patterns can be compressed</li>
      </ul>

      <h3>Modem</h3>
      <p><strong>MOdulator/DEModulator</strong> — Converts digital→analog (modulation) for sending and analog→digital (demodulation) for receiving. Speed: 56 Kbps and higher.</p>

      <h3>Transmission Media</h3>
      <h4>Wired/Guided Media</h4>
      <ul>
        <li><strong>Coaxial Cable</strong> — Center copper wire + mesh shield; up to 10Mbps; low cost; medium EMI immunity</li>
        <li><strong>Twisted Pair Cable</strong> — Pairs of twisted copper wires; reduces EMI; UTP (4 pairs, RJ-45) and STP; 100 meter limit</li>
        <li><strong>Fiber Optic</strong> — Light pulses through glass core; 2 Gbps+; no EMI; extremely fast; expensive; hardest to install</li>
      </ul>

      <h4>Wireless/Unguided Media</h4>
      <ul>
        <li><strong>Microwave</strong> — Earth-based; low-gigahertz; line-of-sight; relay stations every ~48 km</li>
        <li><strong>Satellite</strong> — 35,400 km above equator; can relay voice, data, TV signals</li>
        <li><strong>Infrared</strong> — Short distances (~10 meters); line-of-sight; e.g., TV remotes</li>
      </ul>
    `,
    long: `
      <h3>Synchronous vs Asynchronous Transmission</h3>
      <div class="definition-card">
        <div class="def-term">Asynchronous Transmission</div>
        <div class="def-text">Information sent byte by byte. Each character preceded by START bit and ends with STOP bit. Cheaper and more common. Characters sent at irregular intervals (like keyboard typing).</div>
      </div>
      <div class="definition-card">
        <div class="def-term">Synchronous Transmission</div>
        <div class="def-text">Transmitter and receiver paced by the same clock. Data sent in large blocks. Has supplementary error detection information. Faster than asynchronous.</div>
      </div>

      <h3>Coaxial Cable Types</h3>
      <ul>
        <li>50-Ohm RG-7 or RG-11 — Thick Ethernet</li>
        <li>50-Ohm RG-58 — Thin Ethernet</li>
        <li>75-Ohm RG-59 — Cable television</li>
      </ul>
      <p>Higher RG number = thinner core; lower number = thicker core.</p>

      <h3>Fiber Optic Structure</h3>
      <ul>
        <li>Glass strand (core) at center transmits laser pulses</li>
        <li>Cladding = reflective material around core (no light escapes)</li>
        <li>Bandwidth: 2 Gbps+; No EMI; Extremely low attenuation</li>
        <li>Very expensive and hard to install</li>
      </ul>

      <h3>Channel Properties</h3>
      <ul>
        <li><strong>Baseband</strong> — Single channel; one signal at a time (phone line)</li>
        <li><strong>Broadband</strong> — Multi-channel; multiple signals simultaneously (fiber, microwave, satellite)</li>
        <li><strong>Speed</strong> — Measured in bps (bits per second) or Baud rate</li>
      </ul>
    `,
    keypoints: `
      <div class="important-box">
        <p>⭐ <strong>Key Points:</strong></p>
        <ul>
          <li>5 components: Transmitter, Receiver, Medium, Message, Protocol</li>
          <li>Simplex = one way | Half-Duplex = one way at a time | Full-Duplex = both ways simultaneously</li>
          <li>Modem = MOdulator/DEModulator</li>
          <li>Modulation = digital to analog | Demodulation = analog to digital</li>
          <li>Twisted pair = cheapest; 100 meter limit; RJ-45 connector</li>
          <li>Coaxial = medium cost; up to 10 Mbps</li>
          <li>Fiber Optic = fastest (2 Gbps+); no EMI; most expensive</li>
          <li>Satellite = 35,400 km above equator</li>
          <li>Infrared = max ~10 meters; line-of-sight</li>
          <li>Asynchronous = START and STOP bits per character</li>
          <li>Synchronous = data in blocks; clock-paced</li>
        </ul>
      </div>
    `
  },

  9: {
    title: "Chapter 9: Computer Networking",
    icon: "🌐",
    intro: "This chapter covers computer networks — their types, topologies, devices, protocols, and connection models.",
    short: `
      <h3>What is a Computer Network?</h3>
      <p>A collection of hardware components and computers interconnected by communication channels that allow <strong>sharing of resources and information</strong>. Each device on the network is called a <strong>node</strong>.</p>

      <h3>Network Types (by Geography)</h3>
      <ul>
        <li><strong>PAN</strong> — Personal Area Network; ~10 meters; Bluetooth, USB, Firewire; e.g., phone to PC</li>
        <li><strong>LAN</strong> — Local Area Network; limited area (office, building, school); high speed</li>
        <li><strong>MAN</strong> — Metropolitan Area Network; spans a city or large campus</li>
        <li><strong>WAN</strong> — Wide Area Network; covers country or continent; Internet is an example</li>
      </ul>

      <h3>Network Connection Types</h3>
      <ul>
        <li><strong>Peer-to-Peer (Workgroup)</strong> — Up to 10 users; each computer holds own files; suitable for small businesses</li>
        <li><strong>Client/Server (Domain)</strong> — Centralized server; no user limit; managed security; centralized backup; more secure</li>
      </ul>

      <h3>Network Topologies</h3>
      <ul>
        <li><strong>Bus</strong> — All connected to single linear cable; both ends terminated; simple, inexpensive; not popular today</li>
        <li><strong>Ring</strong> — Nodes in a ring; token passing; each node communicates with upstream/downstream neighbors</li>
        <li><strong>Star</strong> — All nodes connected to central switch; most popular; easy to troubleshoot</li>
        <li><strong>Tree (Hierarchical)</strong> — Upside-down tree; end nodes linked to interior nodes</li>
        <li><strong>Mesh</strong> — Every device connected to every other; full redundancy</li>
        <li><strong>Hybrid</strong> — Combination of topologies (e.g., star-wireless)</li>
      </ul>

      <h3>Network Devices</h3>
      <ul>
        <li><strong>Hub</strong> — Sends message to ALL devices; not intelligent; obsolete</li>
        <li><strong>Repeater</strong> — Cleans, amplifies, retransmits signal; extends cable length</li>
        <li><strong>Switch</strong> — Intelligent hub; sends message only to intended device; knows MAC addresses</li>
        <li><strong>Router</strong> — Connects 2+ different networks; uses routing tables; selects best path</li>
        <li><strong>Bridge</strong> — Connects network segments; types: local, remote, wireless</li>
        <li><strong>Gateway</strong> — Links two completely dissimilar networks; translator + router; slowest</li>
        <li><strong>NIC Card</strong> — Network Interface Card; unique MAC address; wired or wireless</li>
        <li><strong>MODEM</strong> — Converts digital↔analog; for long-distance communication</li>
      </ul>

      <h3>OSI Model</h3>
      <p>Open System Interconnection — created by ISO in the 1970s. Has <strong>7 layers</strong>. Describes how data travels through a network. All layers used in end-to-end systems; only first 3 in intermediate systems.</p>

      <h3>TCP/IP</h3>
      <p>Developed by DARPA for ARPANET. Used by the global Internet. Has 5 layers: Physical, Network Access, Internet, Transport (Host-to-Host), Application.</p>
    `,
    long: `
      <h3>Benefits of Networking</h3>
      <ul>
        <li>Cost effective — shared resources</li>
        <li>Convenient — centralized data</li>
        <li>Reliable backup</li>
        <li>Efficient communication</li>
        <li>Improved productivity</li>
        <li>Systematic backup</li>
        <li>Centralized information</li>
        <li>Improved security</li>
      </ul>

      <h3>Peer-to-Peer vs Client/Server</h3>
      <div class="table-wrap"><table>
        <tr><th>Feature</th><th>Peer-to-Peer</th><th>Client/Server</th></tr>
        <tr><td>Max users</td><td>≤10</td><td>Unlimited</td></tr>
        <tr><td>Security</td><td>Each computer manages own</td><td>Centralized, enforced</td></tr>
        <tr><td>Backup</td><td>Individual</td><td>Centralized</td></tr>
        <tr><td>Cost</td><td>Low</td><td>Higher (server needed)</td></tr>
        <tr><td>Also called</td><td>Workgroup</td><td>Domain</td></tr>
      </table></div>

      <h3>LAN Topology Comparison</h3>
      <div class="table-wrap"><table>
        <tr><th>Topology</th><th>Cable</th><th>Advantage</th><th>Disadvantage</th></tr>
        <tr><td>Bus</td><td>Coaxial</td><td>Simple, cheap</td><td>Single point of failure</td></tr>
        <tr><td>Ring</td><td>Twisted pair</td><td>Equal access</td><td>Break stops whole network</td></tr>
        <tr><td>Star</td><td>Twisted pair</td><td>Easy troubleshoot</td><td>Hub/switch failure = all down</td></tr>
        <tr><td>Mesh</td><td>Any</td><td>Full redundancy</td><td>Very expensive</td></tr>
      </table></div>
    `,
    keypoints: `
      <div class="important-box">
        <p>⭐ <strong>Key Points:</strong></p>
        <ul>
          <li>PAN = ~10m | LAN = building | MAN = city | WAN = country/world</li>
          <li>Peer-to-Peer max = 10 users | Client/Server = unlimited</li>
          <li>Bus topology = cheapest; single coaxial cable</li>
          <li>Star topology = most common today; central switch</li>
          <li>Hub sends to ALL | Switch sends to intended device only</li>
          <li>Router connects 2+ DIFFERENT networks</li>
          <li>Bridge connects similar network segments</li>
          <li>Gateway = translator between dissimilar networks (slowest)</li>
          <li>NIC has unique MAC address</li>
          <li>OSI = 7 layers | TCP/IP = 5 layers</li>
          <li>Ring topology uses token passing</li>
          <li>Repeater cleans and amplifies signal for longer distances</li>
        </ul>
      </div>
    `
  },

  10: {
    title: "Chapter 10: The Internet",
    icon: "🔗",
    intro: "This chapter covers the Internet, WWW, browsers, search engines, URLs, IP addressing, and domain names.",
    short: `
      <h3>What is the Internet?</h3>
      <p>The <strong>largest network in the world</strong>. A global system of interconnected governmental, academic, corporate, public, and private computer networks. Also called "information highway." Based on Internet Protocol Suite (TCP/IP). It is a <strong>packet-switching network</strong>.</p>

      <h3>Internet Services</h3>
      <ul>
        <li><strong>Web Browsing</strong> — HTTP protocol; view web pages via browser</li>
        <li><strong>Email</strong> — Send/receive electronic messages</li>
        <li><strong>FTP</strong> — File Transfer Protocol; upload/download files</li>
        <li><strong>Telnet</strong> — Remote login to computers</li>
        <li><strong>IRC</strong> — Internet Relay Chat; real-time text chat in "channels"</li>
        <li><strong>Online Conferences</strong> — Electronic meetings</li>
      </ul>

      <h3>World Wide Web (WWW)</h3>
      <ul>
        <li>Collection of web pages with text, graphics, and hyperlinks</li>
        <li>A Web site = collection of linked pages with common theme</li>
        <li>Home Page = main page of a website</li>
        <li>Uses <strong>HTTP</strong> (Hypertext Transfer Protocol)</li>
        <li>Supports multimedia (text, sound, video, graphics)</li>
      </ul>

      <h3>Web Browsers</h3>
      <p>Software to access and display web pages. Supports HTTP. Examples: Internet Explorer, Mozilla Firefox, Opera.</p>

      <h3>Search Engines</h3>
      <p>Programs to search for information on the WWW. User enters keywords; engine searches its database.</p>
      <ul>
        <li>Google: http://www.google.com</li>
        <li>Yahoo: http://www.yahoo.com</li>
        <li>AltaVista, Infoseek</li>
      </ul>

      <h3>IP Addressing</h3>
      <p>Each computer has a unique <strong>IP address</strong> — a four-part number. Each part is 0–255, separated by dots. Example: <code>106.29.242.17</code></p>

      <h3>Domain Name & DNS</h3>
      <ul>
        <li><strong>Domain Name</strong> — Human-readable name for an IP address (e.g., www.ku.edu.pk)</li>
        <li><strong>DNS</strong> — Domain Name System; maps domain names to IP addresses</li>
        <li><strong>URL</strong> — Uniform Resource Locator; 3-part address: Protocol + Domain + File path</li>
      </ul>

      <h3>HTML</h3>
      <p><strong>Hypertext Markup Language</strong> — Standard for formatting web pages. Uses tags to tell browsers how to display content.</p>
    `,
    long: `
      <h3>How the Internet Works</h3>
      <p>The Internet uses packet-switching: data is broken into packets, each routed independently across networks, then reassembled at the destination.</p>
      <p>A Packet = unit of information created by TCP software for Internet transmission.</p>

      <h3>URL Structure</h3>
      <p>URL tells the browser 3 things:</p>
      <ol style="color: var(--text2); padding-left:20px; font-size:14px; line-height:1.8;">
        <li>Protocol (e.g., http or ftp)</li>
        <li>Domain (e.g., www.google.com)</li>
        <li>File path on the server (e.g., /search)</li>
      </ol>

      <h3>ISPs (Internet Service Providers)</h3>
      <p>Commercial organizations with permanent Internet connections that sell temporary connections to subscribers. They provide routers that direct Internet traffic.</p>
      <p>Examples: America Online, Microsoft Network, AT&T Networks.</p>

      <h3>Advantages of the Internet</h3>
      <ul>
        <li><strong>Information</strong> — Largest resource of information; search engines like Google</li>
        <li><strong>Communication</strong> — Email across the world in fraction of a second</li>
        <li><strong>Entertainment</strong> — Games, music, movies, chat rooms</li>
        <li><strong>E-commerce</strong> — Online shopping, business transactions</li>
        <li><strong>Community</strong> — Forums, debates, social networking</li>
        <li><strong>Services</strong> — Job search, banking, hotel reservations</li>
      </ul>

      <h3>Disadvantages of the Internet</h3>
      <ul>
        <li><strong>Spamming</strong> — Unsolicited bulk emails; illegal in some jurisdictions</li>
        <li><strong>Theft of Personal Details</strong> — Credit card fraud via virus keyloggers</li>
        <li><strong>Virus Threat</strong> — Hard disk crashes; system slowdown</li>
      </ul>
    `,
    keypoints: `
      <div class="important-box">
        <p>⭐ <strong>Key Points:</strong></p>
        <ul>
          <li>Internet = largest network in the world = "information highway"</li>
          <li>Internet uses packet-switching (TCP/IP)</li>
          <li>WWW uses HTTP protocol</li>
          <li>URL = Protocol + Domain + File path</li>
          <li>IP address = 4 numbers (0–255) separated by dots</li>
          <li>DNS = maps domain names to IP addresses</li>
          <li>HTML = Hypertext Markup Language = format for web pages</li>
          <li>FTP = File Transfer Protocol</li>
          <li>Telnet = remote login</li>
          <li>IRC = Internet Relay Chat</li>
          <li>ISP = Internet Service Provider</li>
          <li>HTTP = Hypertext Transfer Protocol</li>
        </ul>
      </div>
    `
  },

  11: {
    title: "Chapter 11: Security, Copyright & The Law",
    icon: "🔒",
    intro: "This chapter covers computer security threats, types of viruses, protection methods, software copyright, and computer crimes.",
    short: `
      <h3>Data Protection</h3>
      <p>Data is often more valuable than the hardware itself. It can be lost accidentally (hardware failure, virus, unauthorized access) or deliberately.</p>

      <h3>Major Security Threats</h3>
      <ul>
        <li><strong>Denial of Service (DoS)</strong> — Disables a computer/network; makes resource unavailable to legitimate users</li>
        <li><strong>Trojan Horse</strong> — Malicious program disguised as legitimate software; key-loggers steal passwords/credit card numbers</li>
        <li><strong>Viruses</strong> — Replicate and run against user's wishes; spread via email attachments</li>
        <li><strong>Worms</strong> — Self-replicating; spread without human interaction; email-based; very rapid spread</li>
        <li><strong>Sniffing</strong> — Intercepting TCP/IP packets during transfer; eavesdropping by hackers</li>
      </ul>

      <h3>Types of Viruses</h3>
      <ul>
        <li><strong>Resident Virus</strong> — Dwells permanently in RAM; corrupts open/closed files</li>
        <li><strong>Direct Action Virus</strong> — Executes when condition is met; infects files in folder</li>
        <li><strong>Overwrite Virus</strong> — Deletes content of infected files; renders them useless</li>
        <li><strong>Boot Sector Virus</strong> — Affects boot sector of floppy/hard disk</li>
        <li><strong>Macro Virus</strong> — Infects files with macros (e.g., Word/Excel documents)</li>
        <li><strong>Polymorphic Virus</strong> — Encrypts itself differently each time; hard to detect</li>
        <li><strong>File Infector Virus</strong> — Infects .EXE and .COM files</li>
        <li><strong>FAT Virus</strong> — Attacks the File Allocation Table; damages file location info</li>
        <li><strong>Multipartite Virus</strong> — Spreads in multiple ways</li>
        <li><strong>Web Scripting Virus</strong> — Exploits code in web pages</li>
      </ul>

      <h3>Security Prevention Methods</h3>
      <ul>
        <li><strong>Backup</strong> — Regular copies of data on CD-ROM or other media</li>
        <li><strong>Firewall</strong> — Screens access attempts; hardware or software; eliminates vulnerabilities</li>
        <li><strong>Anti-virus Software</strong> — Detects and eliminates viruses; uses virus signature database or heuristic algorithm; quarantines infected files; keep updated daily</li>
      </ul>

      <h3>Hackers vs Crackers</h3>
      <p>Gain unauthorized access to computers/networks by impersonating valid users, guessing passwords, or sitting at unattended workstations. Prevention: Use strong, long, regularly changed passwords.</p>

      <h3>Software Copyright</h3>
      <ul>
        <li>Extension of copyright law to machine-readable software</li>
        <li>Prevents unauthorized copying of software</li>
        <li>One license = one person on one computer</li>
        <li>Using software against license conditions is illegal</li>
      </ul>

      <h3>Types of Cyber Crime</h3>
      <ul>
        <li><strong>Spam</strong> — Unsolicited bulk email; most common cyber crime</li>
        <li><strong>Fraud</strong> — Credit card fraud via keylogger viruses</li>
        <li><strong>Cyber Terrorism</strong> — Terrorist acts via computers/Internet; includes DDoS attacks on government sites</li>
        <li><strong>Piracy</strong> — Illegal downloading (music, software); most talked-about cyber crime</li>
        <li><strong>Harassment</strong> — Hate speech, derogatory comments online</li>
      </ul>
    `,
    long: `
      <h3>Detailed Virus Behavior</h3>
      <p>Viruses can:</p>
      <ul>
        <li>Send your data to a third party then delete it</li>
        <li>Ruin your system (requiring OS reinstallation)</li>
        <li>Slow down system over time</li>
        <li>Cause internet connection to slow</li>
        <li>Cause programs to stop working</li>
        <li>Cause system freeze or inability to boot</li>
      </ul>

      <h3>Virus Spread Methods</h3>
      <ul>
        <li>Email attachments — most common method today</li>
        <li>Removable drives (USB) — carry virus from computer to computer</li>
        <li>Worms exploit OS/application vulnerabilities</li>
        <li>Network file systems — infecting shared files</li>
      </ul>

      <h3>Anti-Virus Detection Methods</h3>
      <ul>
        <li><strong>Virus Signature Database</strong> — Compares files to known virus patterns; most common</li>
        <li><strong>Heuristic Algorithm</strong> — Detects novel viruses based on suspicious behavior; can find new viruses not yet in database</li>
      </ul>

      <h3>Copyright Benefits</h3>
      <ul>
        <li>Developers recover costly development expenses</li>
        <li>Without copyright, companies cannot fund new development</li>
        <li>Promotes innovation in software industry</li>
      </ul>

      <h3>Computer Crime Categories</h3>
      <p>Two main categories:</p>
      <ul>
        <li>Crimes that target computers directly (hacking, DoS)</li>
        <li>Crimes facilitated by computers (fraud, spam, piracy)</li>
      </ul>
    `,
    keypoints: `
      <div class="important-box">
        <p>⭐ <strong>Key Points:</strong></p>
        <ul>
          <li>DoS = Denial of Service attack</li>
          <li>Trojan Horse = disguised malware; key-loggers record keystrokes</li>
          <li>Worms = self-replicate WITHOUT human interaction</li>
          <li>Sniffing = intercepting TCP/IP packets</li>
          <li>Boot Sector Virus = affects floppy/hard disk boot sector</li>
          <li>Macro Virus = infects Word/Excel macro files</li>
          <li>Polymorphic Virus = encrypts itself differently each time</li>
          <li>FAT Virus = attacks File Allocation Table</li>
          <li>3 Prevention methods: Backup, Firewall, Anti-virus</li>
          <li>Anti-virus uses: Signature database OR Heuristic algorithm</li>
          <li>Spam = most common cyber crime</li>
          <li>Piracy = most talked-about cyber crime</li>
          <li>1 software license = 1 person on 1 computer</li>
        </ul>
      </div>
    `
  }
};

// ===== LOAD CHAPTER =====
function loadChapter(num) {
  // Update sidebar
  document.querySelectorAll('.sidebar-list li').forEach(li => li.classList.remove('active'));
  const sitem = document.getElementById('sitem-' + num);
  if (sitem) sitem.classList.add('active');

  const ch = chapterNotes[num];
  if (!ch) return;

  const content = document.getElementById('notesContent');
  content.innerHTML = `
    <div class="notes-wrapper">
      <h2 class="chapter-heading">${ch.icon} ${ch.title}</h2>
      <p class="chapter-intro">${ch.intro}</p>
      <div class="note-tabs">
        <button class="note-tab active" onclick="switchTab(this, 'short-${num}')">📝 Short Notes</button>
        <button class="note-tab" onclick="switchTab(this, 'long-${num}')">📖 Long Notes</button>
        <button class="note-tab" onclick="switchTab(this, 'key-${num}')">⭐ Key Points</button>
      </div>
      <div id="short-${num}" class="note-panel active">${ch.short}</div>
      <div id="long-${num}" class="note-panel">${ch.long}</div>
      <div id="key-${num}" class="note-panel">${ch.keypoints}</div>
    </div>
  `;
  content.scrollTop = 0;
}

function switchTab(btn, panelId) {
  const tabs = btn.closest('.note-tabs').querySelectorAll('.note-tab');
  tabs.forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  const wrapper = btn.closest('.notes-wrapper');
  wrapper.querySelectorAll('.note-panel').forEach(p => p.classList.remove('active'));
  document.getElementById(panelId).classList.add('active');
}

// ===== MCQ DATA =====
const mcqs = {
  1: [
    { q: "What is a computer?", opts: ["A mechanical device that stores books", "An electronic device that accepts data, processes it and produces output", "A type of telephone", "A device for printing"], ans: 1 },
    { q: "The word 'computer' is derived from the word:", opts: ["Compilation", "Compare", "Compute", "Communication"], ans: 2 },
    { q: "Which type of computer deals with continuously varying quantities?", opts: ["Digital Computer", "Analog Computer", "Hybrid Computer", "General Purpose Computer"], ans: 1 },
    { q: "Digital computers represent data as:", opts: ["Continuous signals", "Binary (0s and 1s)", "Decimal numbers", "Voltage levels"], ans: 1 },
    { q: "The four operations of a computer are:", opts: ["Input, Process, Output, Storage", "Read, Write, Execute, Print", "Start, Run, Stop, Save", "Scan, Edit, Format, Print"], ans: 0 },
    { q: "Which type of computer is manufactured for a specific task only?", opts: ["General Purpose", "Hybrid", "Analog", "Special Purpose"], ans: 3 },
    { q: "Which computer is the fastest and most powerful?", opts: ["Minicomputer", "Mainframe", "Supercomputer", "Workstation"], ans: 2 },
    { q: "Which computer can support hundreds or thousands of users simultaneously?", opts: ["Laptop", "Workstation", "Minicomputer", "Mainframe"], ans: 3 },
    { q: "Data is defined as:", opts: ["Processed meaningful information", "Raw unprocessed facts and figures", "Computer programs", "Output results"], ans: 1 },
    { q: "Information Technology (IT) is the combination of:", opts: ["Hardware and software", "Computer and communication technology", "Internet and email", "Data and databases"], ans: 1 },
    { q: "CAD stands for:", opts: ["Computer Aided Data", "Computer Assisted Design", "Computer Aided Design", "Computer Application Design"], ans: 2 },
    { q: "Laptop computers are also known as:", opts: ["Desktop PCs", "Notebook computers", "Workstations", "Mainframes"], ans: 1 },
    { q: "Supercomputers achieve their speed mainly through:", opts: ["Single processor", "Large hard disks", "Parallelism", "High RAM"], ans: 2 },
    { q: "The process of converting input data into required output is called:", opts: ["Data Entry", "Data Processing", "Data Storage", "Data Output"], ans: 1 },
    { q: "Which is NOT a characteristic of computers?", opts: ["Speed", "Accuracy", "Creativity", "Reliability"], ans: 2 }
  ],
  2: [
    { q: "Who is called the Father of Modern Computers?", opts: ["Ada Lovelace", "Herman Hollerith", "Charles Babbage", "John von Neumann"], ans: 2 },
    { q: "The first calculator in history was:", opts: ["Analytical Engine", "Abacus", "ENIAC", "Difference Engine"], ans: 1 },
    { q: "Ada Lovelace is considered the world's first:", opts: ["Computer designer", "Programmer", "Hardware engineer", "Database administrator"], ans: 1 },
    { q: "ENIAC was completed in:", opts: ["1936", "1945", "1952", "1960"], ans: 1 },
    { q: "ENIAC used how many vacuum tubes?", opts: ["9,000", "14,000", "19,000", "25,000"], ans: 2 },
    { q: "Herman Hollerith's company eventually became:", opts: ["Apple", "Microsoft", "IBM", "Intel"], ans: 2 },
    { q: "The first generation of computers used:", opts: ["Transistors", "Integrated Circuits", "Vacuum Tubes", "Microprocessors"], ans: 2 },
    { q: "Which generation introduced transistor technology?", opts: ["1st", "2nd", "3rd", "4th"], ans: 1 },
    { q: "Integrated Circuits were introduced in which generation?", opts: ["1st", "2nd", "3rd", "4th"], ans: 2 },
    { q: "Personal computers were introduced in which generation?", opts: ["2nd", "3rd", "4th", "5th"], ans: 2 },
    { q: "The 5th generation of computers focuses on:", opts: ["Transistors", "Vacuum Tubes", "Artificial Intelligence", "VLSI"], ans: 2 },
    { q: "Who developed the stored-program concept?", opts: ["Charles Babbage", "Ada Lovelace", "John von Neumann", "Herman Hollerith"], ans: 2 },
    { q: "The Abacus was first recorded as used in approximately:", opts: ["200 BC", "500 BC", "1000 AD", "1500 AD"], ans: 1 },
    { q: "What was the programming language named after Ada Lovelace?", opts: ["BASIC", "Pascal", "Ada", "COBOL"], ans: 2 },
    { q: "Which programming method was used in 1st generation computers?", opts: ["Assembly language", "High-level language", "Machine language", "Natural language"], ans: 2 }
  ],
  3: [
    { q: "CPU stands for:", opts: ["Central Processing Unit", "Computer Processing Unit", "Central Program Unit", "Core Processing Unit"], ans: 0 },
    { q: "The 'brain' of the computer is:", opts: ["RAM", "ROM", "CPU", "Hard Disk"], ans: 2 },
    { q: "The CPU consists of:", opts: ["ALU, Control Unit, Registers", "RAM, ROM, Cache", "Hard Disk, RAM, CPU", "Monitor, Keyboard, CPU"], ans: 0 },
    { q: "MAR stands for:", opts: ["Memory Access Register", "Memory Address Register", "Main Address Register", "Memory Allocation Register"], ans: 1 },
    { q: "The machine cycle order is:", opts: ["Execute, Fetch, Decode, Store", "Fetch, Decode, Execute, Store", "Decode, Fetch, Store, Execute", "Store, Execute, Decode, Fetch"], ans: 1 },
    { q: "RAM stands for:", opts: ["Read Access Memory", "Random Access Memory", "Rapid Access Memory", "Read Accessible Memory"], ans: 1 },
    { q: "Which memory is volatile?", opts: ["ROM", "PROM", "EPROM", "RAM"], ans: 3 },
    { q: "ROM is erased using:", opts: ["Magnetic field", "UV (Ultraviolet) light", "Heat", "Electricity surge"], ans: 1 },
    { q: "Cache memory is located:", opts: ["On the hard disk", "Between CPU and RAM", "In the motherboard power supply", "In the monitor"], ans: 1 },
    { q: "Clock speed is measured in:", opts: ["MIPS", "MHz or GHz", "Megabytes", "Bits per second"], ans: 1 },
    { q: "CISC stands for:", opts: ["Complex Instruction Set Computing", "Central Instruction Set Computing", "Computer Integrated System Computing", "Complex Interface Set Computing"], ans: 0 },
    { q: "The accumulator register stores:", opts: ["Memory addresses", "Results of ALU operations", "Next instruction address", "Current instruction"], ans: 1 },
    { q: "What does the Program Counter (PC) hold?", opts: ["Current instruction", "ALU result", "Address of next instruction", "Data being processed"], ans: 2 },
    { q: "L1 cache is typically:", opts: ["On the motherboard", "Within the CPU", "On the hard disk", "In the RAM slot"], ans: 1 },
    { q: "MIPS is a measure of:", opts: ["Memory size", "Hard disk speed", "Processor speed (instructions per second)", "Network speed"], ans: 2 }
  ],
  4: [
    { q: "An inkjet printer is an example of a:", opts: ["Laser printer", "Impact printer", "Non-impact printer", "Thermal printer"], ans: 2 },
    { q: "OCR can confuse which characters?", opts: ["A and B", "S and 5, B and 8", "X and Y", "0 and O"], ans: 1 },
    { q: "MICR is used in:", opts: ["Supermarkets", "Bank cheques", "Lottery cards", "Medical records"], ans: 1 },
    { q: "OMR is used for:", opts: ["Reading barcodes", "Scanning photographs", "MCQ answer sheets and lottery cards", "Bank account cards"], ans: 2 },
    { q: "The standard dot pitch for monitors is:", opts: [".50 mm", ".38 mm", ".28 mm", ".15 mm"], ans: 2 },
    { q: "Resolution refers to:", opts: ["Color depth", "Number of pixels on screen (horizontal × vertical)", "Screen size in inches", "Refresh rate"], ans: 1 },
    { q: "Laser printer quality is measured in:", opts: ["PPM", "DPI", "CPS", "Hz"], ans: 1 },
    { q: "A joystick is mainly used for:", opts: ["Drawing", "Text entry", "Computer games", "Spreadsheets"], ans: 2 },
    { q: "Which device reads data from credit cards?", opts: ["OCR", "OMR", "Magnetic Strip Reader", "Barcode Reader"], ans: 2 },
    { q: "Inkjet printers use which colors (CMYK)?", opts: ["Red, Green, Blue, White", "Cyan, Yellow, Magenta, Black", "Blue, Red, Yellow, Green", "Orange, Purple, Brown, Black"], ans: 1 },
    { q: "A plotter draws images using:", opts: ["Ink dots", "Laser beams", "Pens and straight lines", "Thermal heat"], ans: 2 },
    { q: "True Color (24-bit) supports how many colors?", opts: ["256", "32,000", "16 million", "4 billion"], ans: 2 },
    { q: "Which input device is 'essentially an upside-down mouse'?", opts: ["Touch Pad", "Joystick", "Tracker Ball", "Light Pen"], ans: 2 },
    { q: "EPOS stands for:", opts: ["Electronic Print Output System", "Electronic Point of Sale", "Electrical Power Output System", "Electronic Processing Operating System"], ans: 1 },
    { q: "A dot matrix printer uses:", opts: ["Laser and toner", "Ink spray nozzles", "Electromagnetically activated pins + ink ribbon", "Thermal heat"], ans: 2 }
  ],
  5: [
    { q: "A 3.5 inch floppy disk has a capacity of:", opts: ["720 KB", "1.44 MB", "100 MB", "1 GB"], ans: 1 },
    { q: "Which is the primary storage device in a computer?", opts: ["Floppy Disk", "CD-ROM", "Hard Disk Drive", "USB Flash Drive"], ans: 2 },
    { q: "CD technology is based on:", opts: ["Magnetic fields", "Laser beams", "Electricity", "Infrared sensors"], ans: 1 },
    { q: "In optical discs, pits represent:", opts: ["0 (zero)", "1 (one)", "Both 0 and 1", "Neither"], ans: 1 },
    { q: "CD-RW stands for:", opts: ["Compact Disc Read/Write", "Compact Disc Rewritable", "Compact Disc Removable Write", "Compact Disc Random Write"], ans: 1 },
    { q: "Magnetic tape provides which type of access?", opts: ["Random access", "Direct access", "Sequential access", "Parallel access"], ans: 2 },
    { q: "USB Flash drives are also called:", opts: ["Floppy drives", "Thumb drives or jump drives", "Smart cards", "Zip disks"], ans: 1 },
    { q: "RAID stands for:", opts: ["Random Array of Independent Discs", "Redundant Arrays of Independent Discs", "Rapid Access Internal Disk", "Remote Access Independent Drive"], ans: 1 },
    { q: "Which storage uses NO moving parts?", opts: ["HDD", "CD-RW", "Floppy Disk", "SSD (Solid State Drive)"], ans: 3 },
    { q: "CDs typically hold:", opts: ["100 MB to 400 MB", "650 MB to 1 GB", "4 GB to 8 GB", "25 GB"], ans: 1 },
    { q: "The NTFS file system is used by:", opts: ["Old DOS systems", "Modern Windows", "Only Linux", "Optical discs"], ans: 1 },
    { q: "Smart cards store approximately:", opts: ["1 MB", "64 KB or less", "1 GB", "100 MB"], ans: 1 },
    { q: "Hard disk platters spin at a speed of:", opts: ["300 RPM", "600 RPM", "5,400 to 15,000 RPM", "50,000 RPM"], ans: 2 },
    { q: "Which is NOT an optical storage device?", opts: ["CD-ROM", "DVD-RW", "Magnetic Disk", "CD-R"], ans: 2 },
    { q: "Partitioning divides:", opts: ["A file into smaller files", "A hard drive into logical drives", "Data into packets", "RAM into segments"], ans: 1 }
  ],
  6: [
    { q: "An operating system is an example of:", opts: ["Application software", "System software", "Programming software", "Utility software"], ans: 1 },
    { q: "Which is NOT an operating system?", opts: ["Windows", "Linux", "Compiler", "MS-DOS"], ans: 2 },
    { q: "GUI stands for:", opts: ["Graphical User Input", "Graphical User Interface", "General Utility Interface", "Generated User Interaction"], ans: 1 },
    { q: "Which OS uses text commands (CLI)?", opts: ["Windows 10", "MacOS", "MS-DOS and Unix", "Android"], ans: 2 },
    { q: "A compiler translates:", opts: ["One statement at a time", "The complete program at once", "Binary to text", "Assembly to HTML"], ans: 1 },
    { q: "An interpreter translates:", opts: ["Complete program at once", "Assembly language only", "One statement at a time, stopping at errors", "Binary to text"], ans: 2 },
    { q: "Assembler translates:", opts: ["High-level to machine code", "Assembly language to machine code", "Java to C++", "Binary to ASCII"], ans: 1 },
    { q: "Machine language programs use:", opts: ["English-like statements", "Mnemonics", "Binary code (0s and 1s)", "SQL queries"], ans: 2 },
    { q: "A disk defragmenter:", opts: ["Deletes files", "Detects and consolidates fragmented files for efficiency", "Increases disk space by compression", "Scans for viruses"], ans: 1 },
    { q: "Which software allows multiple users simultaneously?", opts: ["Single-user OS", "Multi-user OS", "Single-tasking OS", "Embedded OS"], ans: 1 },
    { q: "Linux is:", opts: ["Paid commercial software", "Only for Apple hardware", "Free and similar to Unix", "A programming language"], ans: 2 },
    { q: "A word processing program is a type of:", opts: ["System software", "Application software", "Utility software", "Programming software"], ans: 1 },
    { q: "MS Excel is used primarily for:", opts: ["Word processing", "Numerical calculations and spreadsheets", "Presentations", "Email"], ans: 1 },
    { q: "Device driver software allows:", opts: ["Virus detection", "OS to communicate with specific hardware", "Internet browsing", "File compression"], ans: 1 },
    { q: "Real-time operating systems are characterized by:", opts: ["Slow response", "Instant response to input", "Multi-user support only", "Large memory usage"], ans: 1 }
  ],
  7: [
    { q: "A group of 4 bits is called:", opts: ["Byte", "Word", "Nibble", "Kilobyte"], ans: 2 },
    { q: "A group of 8 bits is called:", opts: ["Nibble", "Word", "Byte", "Kilobyte"], ans: 2 },
    { q: "A Word consists of:", opts: ["4 bits", "8 bits", "16 bits", "32 bits"], ans: 2 },
    { q: "1 Kilobyte (KB) equals:", opts: ["1,000 bytes", "1,024 bytes", "10,000 bytes", "512 bytes"], ans: 1 },
    { q: "1 Gigabyte (GB) equals:", opts: ["1,024 KB", "1,024 MB", "1,024 TB", "1,024 Bytes"], ans: 1 },
    { q: "1 Terabyte (TB) equals:", opts: ["1,024 KB", "1,024 MB", "1,024 GB", "1,024 PB"], ans: 2 },
    { q: "In ASCII, the letter 'A' is represented as:", opts: ["64", "65", "97", "128"], ans: 1 },
    { q: "ASCII uses how many standard characters?", opts: ["64", "128", "256", "512"], ans: 1 },
    { q: "Unicode uses how many bits?", opts: ["7 bits", "8 bits", "16 bits", "32 bits"], ans: 2 },
    { q: "BCD stands for:", opts: ["Binary Coded Data", "Binary Coded Decimal", "Basic Coded Digit", "Byte Coded Decimal"], ans: 1 },
    { q: "EBCDIC was introduced in:", opts: ["1952", "1964", "1972", "1980"], ans: 1 },
    { q: "The MSB (Most Significant Bit) in a byte is:", opts: ["Bit 0", "Bit 4", "Bit 7", "Bit 8"], ans: 2 },
    { q: "All data in a computer is stored as:", opts: ["Decimal numbers", "Letters and numbers", "0s and 1s (binary)", "Hexadecimal"], ans: 2 },
    { q: "Which encoding supports ALL world languages?", opts: ["ASCII", "BCD", "EBCDIC", "Unicode"], ans: 3 },
    { q: "A byte contains how many nibbles?", opts: ["1", "2", "4", "8"], ans: 1 }
  ],
  8: [
    { q: "Data communication involves transmission of:", opts: ["Analog signals only", "Digital signals over a communication channel", "Paper documents", "Physical media"], ans: 1 },
    { q: "Modem stands for:", opts: ["Modern Demodulator", "Modulator/Demodulator", "Module/Decoder", "Modern Module"], ans: 1 },
    { q: "Simplex transmission means:", opts: ["Both directions simultaneously", "Both directions alternately", "One direction only", "No transmission"], ans: 2 },
    { q: "Full-duplex transmission means:", opts: ["One direction only", "Both directions but not simultaneously", "Both directions simultaneously", "No transmission"], ans: 2 },
    { q: "Half-duplex transmission means:", opts: ["Both directions simultaneously", "One direction only", "Both directions but ONE AT A TIME", "Three-way transmission"], ans: 2 },
    { q: "The fastest transmission medium is:", opts: ["Coaxial cable", "Twisted pair cable", "Fiber optic cable", "Infrared"], ans: 2 },
    { q: "Twisted pair cable uses which connector for 4 pairs?", opts: ["RJ-11", "RJ-45", "BNC", "USB"], ans: 1 },
    { q: "Fiber optic cable transmits data using:", opts: ["Electrical pulses", "Magnetic fields", "Light pulses (laser)", "Radio waves"], ans: 2 },
    { q: "Coaxial cable capacity is approximately:", opts: ["1 Mbps", "10 Mbps", "2 Gbps", "100 Gbps"], ans: 1 },
    { q: "Satellites are stationed approximately how high above equator?", opts: ["10,000 km", "22,000 km (35,400 km)", "100,000 km", "500 km"], ans: 1 },
    { q: "In asynchronous transmission, each character is preceded by:", opts: ["STOP bit", "START bit", "Parity bit", "Check bit"], ans: 1 },
    { q: "Modulation refers to converting:", opts: ["Analog to digital", "Digital to analog", "Binary to text", "Text to binary"], ans: 1 },
    { q: "Infrared communication works within:", opts: ["1 km", "100 meters", "10 meters", "1 meter"], ans: 2 },
    { q: "Terrestrial microwave uses what type of path?", opts: ["Curved path around earth", "Line-of-sight", "Underground cables", "Satellite relay"], ans: 1 },
    { q: "Which medium has NO EMI interference?", opts: ["Coaxial cable", "Twisted pair", "Fiber optic", "UTP"], ans: 2 }
  ],
  9: [
    { q: "PAN stands for:", opts: ["Public Area Network", "Personal Area Network", "Private Access Network", "Peer-to-peer Area Network"], ans: 1 },
    { q: "LAN stands for:", opts: ["Large Area Network", "Local Area Network", "Linked Access Network", "Limited Access Network"], ans: 1 },
    { q: "WAN stands for:", opts: ["Wide Access Network", "Wide Area Network", "Wireless Area Network", "Web Area Network"], ans: 1 },
    { q: "Two dissimilar networks can be connected by a:", opts: ["Switch", "Hub", "Gateway", "Repeater"], ans: 2 },
    { q: "Which topology connects all computers to a central switch?", opts: ["Bus", "Ring", "Star", "Mesh"], ans: 2 },
    { q: "The cheapest network topology is:", opts: ["Star", "Ring", "Bus", "Mesh"], ans: 2 },
    { q: "In ring topology, access is controlled through:", opts: ["Password", "Token", "Switch", "Router"], ans: 1 },
    { q: "A hub sends data to:", opts: ["Only the intended device", "All connected devices", "Only the server", "Only two devices"], ans: 1 },
    { q: "A switch sends data to:", opts: ["All devices", "Only the intended device", "Only the router", "Only wireless devices"], ans: 1 },
    { q: "A router connects:", opts: ["Two computers", "Network segments of same type", "Two or more DIFFERENT networks", "Only wireless devices"], ans: 2 },
    { q: "NIC stands for:", opts: ["Network Interface Card", "Network Internal Connection", "Node Interface Card", "Network Integrated Circuit"], ans: 0 },
    { q: "OSI model has how many layers?", opts: ["4", "5", "6", "7"], ans: 3 },
    { q: "Peer-to-peer networks support a maximum of:", opts: ["5 users", "10 users", "50 users", "Unlimited users"], ans: 1 },
    { q: "Client/Server networks are also called:", opts: ["Workgroups", "Domains", "Topologies", "Meshes"], ans: 1 },
    { q: "A repeater is used to:", opts: ["Block unwanted traffic", "Connect different network types", "Amplify and retransmit signals for longer distances", "Assign IP addresses"], ans: 2 }
  ],
  10: [
    { q: "ISP stands for:", opts: ["International Service Provider", "Internet Service Provider", "Internet Switching Protocol", "Internal Service Protocol"], ans: 1 },
    { q: "HTTP stands for:", opts: ["High Text Transfer Protocol", "Hypertext Transfer Protocol", "Hybrid Text Transfer Protocol", "Host Transfer Protocol"], ans: 1 },
    { q: "WWW stands for:", opts: ["Wide World Web", "World Wide Web", "World Wire Web", "Web World Wide"], ans: 1 },
    { q: "URL stands for:", opts: ["Universal Resource Locator", "Uniform Resource Locator", "Universal Remote Link", "Uniform Router Locator"], ans: 1 },
    { q: "An IP address consists of:", opts: ["4 parts (0–255) separated by dots", "6 parts separated by colons", "8 characters", "3 parts separated by slashes"], ans: 0 },
    { q: "DNS stands for:", opts: ["Digital Network System", "Domain Name System", "Data Network Service", "Digital Node Server"], ans: 1 },
    { q: "FTP stands for:", opts: ["File Transmission Protocol", "File Transfer Protocol", "Fast Transfer Protocol", "File Text Protocol"], ans: 1 },
    { q: "HTML is used for:", opts: ["Programming applications", "Formatting web pages", "Email protocols", "Database management"], ans: 1 },
    { q: "The web browser is used to:", opts: ["Create web pages", "Access and display web pages", "Send emails only", "Configure network settings"], ans: 1 },
    { q: "IRC stands for:", opts: ["Internet Relay Chat", "Internet Remote Connection", "Integrated Router Circuit", "Internet Routing Channel"], ans: 0 },
    { q: "The Internet is also called:", opts: ["Information superhighway", "Data highway", "Both A and B", "World Wide Web"], ans: 0 },
    { q: "Packet switching means:", opts: ["Sending data in one large block", "Breaking data into packets and routing each independently", "Switching between different protocols", "Analog transmission"], ans: 1 },
    { q: "Telnet allows:", opts: ["File transfer", "Remote login to computers", "Web browsing", "Email"], ans: 1 },
    { q: "A website's main page is called:", opts: ["Web page", "URL", "Home page", "DNS"], ans: 2 },
    { q: "Which is NOT an advantage of the Internet?", opts: ["Access to information", "Global communication", "Spamming and privacy loss", "E-commerce"], ans: 2 }
  ],
  11: [
    { q: "DoS stands for:", opts: ["Data on Server", "Denial of Service", "Data Operating System", "Distributed Online System"], ans: 1 },
    { q: "A Trojan Horse is:", opts: ["A fast computer virus", "Malicious program disguised as legitimate software", "A type of firewall", "A network device"], ans: 1 },
    { q: "Worms differ from viruses in that worms:", opts: ["Are less harmful", "Only affect Windows", "Self-replicate WITHOUT human interaction", "Cannot spread via email"], ans: 2 },
    { q: "Sniffing involves:", opts: ["Installing malware", "Intercepting TCP/IP packets during transfer", "Creating fake websites", "Password cracking only"], ans: 1 },
    { q: "A polymorphic virus:", opts: ["Only infects .doc files", "Encrypts itself differently each time", "Only infects boot sectors", "Cannot be detected"], ans: 1 },
    { q: "Boot sector virus affects:", opts: ["Only program files (.exe)", "The boot sector of floppy/hard disk", "Only email attachments", "Only USB drives"], ans: 1 },
    { q: "A FAT virus attacks:", opts: ["Program files", "Email systems", "File Allocation Table", "Network cards"], ans: 2 },
    { q: "A firewall:", opts: ["Removes viruses", "Screens and limits access to your system", "Speeds up internet", "Backs up your data"], ans: 1 },
    { q: "Anti-virus software uses which detection method?", opts: ["Firewall analysis", "Virus signature database or heuristic algorithm", "Only manual scanning", "Email filtering only"], ans: 1 },
    { q: "Software piracy means:", opts: ["Creating original software", "Illegally copying copyrighted software", "Selling open-source software", "Testing software for bugs"], ans: 1 },
    { q: "Software copyright gives a license for:", opts: ["Unlimited copies", "Only corporate use", "One person on one computer", "Academic use only"], ans: 2 },
    { q: "The most common cyber crime is:", opts: ["Hacking", "Cyber terrorism", "Spam (unsolicited bulk email)", "Piracy"], ans: 2 },
    { q: "Cyber terrorism includes:", opts: ["Buying goods online", "Acts of terrorism using computers/internet", "Legal email marketing", "Cloud storage"], ans: 1 },
    { q: "A key-logger records:", opts: ["Screen screenshots", "Every keystroke on the keyboard", "Web browsing history only", "File access logs"], ans: 1 },
    { q: "Which prevention method involves regular copies of data?", opts: ["Firewall", "Anti-virus", "Backup", "Encryption"], ans: 2 }
  ]
};

// ===== QUIZ LOGIC =====
let currentQuiz = [];
let currentQ = 0;
let userAnswers = [];
let quizChapter = null;

function startQuiz(ch) {
  quizChapter = ch;
  if (ch === 'all') {
    currentQuiz = [];
    for (let i = 1; i <= 11; i++) {
      // take 5-6 questions per chapter
      const qs = mcqs[i];
      const selected = qs.slice(0, Math.min(6, qs.length));
      currentQuiz.push(...selected.map(q => ({ ...q, chapter: i })));
    }
    // Shuffle
    currentQuiz = currentQuiz.sort(() => Math.random() - 0.5).slice(0, 60);
  } else {
    currentQuiz = mcqs[ch].map(q => ({ ...q, chapter: ch }));
  }

  currentQ = 0;
  userAnswers = new Array(currentQuiz.length).fill(null);

  document.getElementById('quiz-select-screen').style.display = 'none';
  document.getElementById('quiz-result-screen').style.display = 'none';
  document.getElementById('quiz-active-screen').style.display = 'block';

  document.getElementById('q-total').textContent = currentQuiz.length;
  renderQuestion();
}

function renderQuestion() {
  const q = currentQuiz[currentQ];
  document.getElementById('q-current').textContent = 'Q ' + (currentQ + 1);
  document.getElementById('qNumber').textContent = 'Question ' + (currentQ + 1) + ' of ' + currentQuiz.length;
  document.getElementById('qText').textContent = q.q;

  const progress = ((currentQ + 1) / currentQuiz.length) * 100;
  document.getElementById('quizProgressFill').style.width = progress + '%';

  const optionsEl = document.getElementById('qOptions');
  const letters = ['A', 'B', 'C', 'D'];
  optionsEl.innerHTML = '';
  q.opts.forEach((opt, i) => {
    const btn = document.createElement('div');
    btn.className = 'q-option';
    if (userAnswers[currentQ] === i) btn.classList.add('selected');
    btn.innerHTML = `<span class="option-letter">${letters[i]}</span>${opt}`;
    btn.onclick = () => selectOption(i);
    optionsEl.appendChild(btn);
  });

  // Reset feedback
  const fb = document.getElementById('qFeedback');
  fb.className = 'q-feedback';
  fb.textContent = '';

  // Show correct buttons
  const isLast = currentQ === currentQuiz.length - 1;
  document.getElementById('nextBtn').style.display = (userAnswers[currentQ] !== null && !isLast) ? 'inline-block' : 'none';
  document.getElementById('submitBtn').style.display = (userAnswers[currentQ] !== null && isLast) ? 'inline-block' : 'none';
}

function selectOption(idx) {
  if (userAnswers[currentQ] !== null) return; // Already answered

  const q = currentQuiz[currentQ];
  userAnswers[currentQ] = idx;

  const options = document.querySelectorAll('.q-option');
  options.forEach((opt, i) => {
    if (i === q.ans) {
      opt.classList.add('correct');
    } else if (i === idx && idx !== q.ans) {
      opt.classList.add('wrong');
    }
    opt.style.cursor = 'default';
  });

  const fb = document.getElementById('qFeedback');
  if (idx === q.ans) {
    fb.className = 'q-feedback correct-fb show';
    fb.textContent = '✔ Correct! Well done.';
  } else {
    fb.className = 'q-feedback wrong-fb show';
    fb.textContent = `✘ Incorrect. The correct answer is: ${q.opts[q.ans]}`;
  }

  const isLast = currentQ === currentQuiz.length - 1;
  document.getElementById('nextBtn').style.display = (!isLast) ? 'inline-block' : 'none';
  document.getElementById('submitBtn').style.display = isLast ? 'inline-block' : 'none';
}

function nextQuestion() {
  if (currentQ < currentQuiz.length - 1) {
    currentQ++;
    renderQuestion();
  }
}

function submitQuiz() {
  let correct = 0;
  userAnswers.forEach((ans, i) => {
    if (ans === currentQuiz[i].ans) correct++;
  });

  const total = currentQuiz.length;
  const wrong = total - correct;
  const pct = Math.round((correct / total) * 100);

  document.getElementById('quiz-active-screen').style.display = 'none';
  document.getElementById('quiz-result-screen').style.display = 'block';

  document.getElementById('rCorrect').textContent = correct;
  document.getElementById('rWrong').textContent = wrong;
  document.getElementById('rTotal').textContent = total;
  document.getElementById('scorePct').textContent = pct + '%';

  // Animate circle
  const circumference = 314;
  const offset = circumference - (pct / 100) * circumference;
  setTimeout(() => {
    document.getElementById('scoreCircle').style.strokeDashoffset = offset;
    document.getElementById('scoreCircle').style.transition = 'stroke-dashoffset 1.2s ease';
  }, 200);

  // Grade
  let grade, trophy;
  if (pct >= 90) { grade = '🌟 Outstanding! Excellent work!'; trophy = '🏆'; }
  else if (pct >= 75) { grade = '🎉 Great job! Well prepared.'; trophy = '🥇'; }
  else if (pct >= 60) { grade = '👍 Good effort! Keep studying.'; trophy = '🥈'; }
  else if (pct >= 45) { grade = '📚 Needs improvement. Review notes.'; trophy = '🥉'; }
  else { grade = '💪 Don\'t give up! Study more and retry.'; trophy = '📖'; }

  document.getElementById('resultGrade').textContent = grade;
  document.getElementById('resultTrophy').textContent = trophy;

  // Review wrong answers
  const reviewEl = document.getElementById('resultReview');
  const wrongItems = userAnswers.reduce((acc, ans, i) => {
    if (ans !== currentQuiz[i].ans) acc.push(i);
    return acc;
  }, []);

  if (wrongItems.length > 0) {
    reviewEl.innerHTML = `<h3 style="color:var(--accent);margin-bottom:12px;">📋 Review Wrong Answers (${wrongItems.length})</h3>`;
    wrongItems.slice(0, 15).forEach(i => {
      const q = currentQuiz[i];
      const userAns = userAnswers[i] !== null ? q.opts[userAnswers[i]] : 'Not answered';
      reviewEl.innerHTML += `
        <div class="review-item rev-wrong">
          <div class="review-q">Q${i+1}: ${q.q}</div>
          <div class="review-a rev-your">Your answer: ${userAns}</div>
          <div class="review-a rev-correct-text">✔ Correct: ${q.opts[q.ans]}</div>
        </div>
      `;
    });
    if (wrongItems.length > 15) {
      reviewEl.innerHTML += `<p style="color:var(--text3);font-size:13px;text-align:center;margin-top:8px;">...and ${wrongItems.length - 15} more wrong answers</p>`;
    }
  } else {
    reviewEl.innerHTML = '<p style="color:#10b981;text-align:center;font-size:15px;margin-top:16px;">🎯 Perfect Score! All answers correct!</p>';
  }
}

function exitQuiz() {
  document.getElementById('quiz-select-screen').style.display = 'block';
  document.getElementById('quiz-active-screen').style.display = 'none';
  document.getElementById('quiz-result-screen').style.display = 'none';
  // Reset circle
  document.getElementById('scoreCircle').style.strokeDashoffset = 314;
  document.getElementById('scoreCircle').style.transition = 'none';
}

function retryQuiz() {
  document.getElementById('quiz-result-screen').style.display = 'none';
  document.getElementById('scoreCircle').style.strokeDashoffset = 314;
  document.getElementById('scoreCircle').style.transition = 'none';
  startQuiz(quizChapter);
}
