/* Hub data. The teacher updates this file after every lesson; index.html renders it.
   Keep it free of personal data: the site is public. */
window.HUB = {
  updated: "2026-12-30",
  tracks: [
    {
      id: "it", name: "IT and certs", folder: "it", cls: "track-it", status: "active",
      mission: "Get stronger as an IT specialist and earn CompTIA A+ → Network+ → Security+.",
      goal: { label: "A+ Core 1 (220-1201)", target: "2027-02", total: 63, unit: "Core 1 video topics" },
      glossary: "it/reference/glossary.html"
    },
    {
      id: "app", name: "App building", folder: "app-building", cls: "track-app", status: "active",
      mission: "Understand the React + TypeScript apps I vibe-code well enough to debug them myself.",
      glossary: "app-building/reference/glossary.html"
    },
    {
      id: "data", name: "Data analysis", folder: "data-analysis", cls: "track-data", status: "soon",
      mission: "Upgrade and automate recurring reports; sanity-check analysis. Coming soon."
    },
    {
      id: "side", name: "Side quests", folder: "side-quests", cls: "track-side", status: "active",
      mission: "Whatever catches my interest, kept apart from the main tracks.",
      glossary: null
    }
  ],
  /* Newest last. `covers` counts toward the track goal (e.g. Core 1 topics covered). */
  lessons: [
    {
      track: "it", num: "0001", date: "2026-09-26", covers: 1,
      title: "The four settings every device needs",
      path: "it/lessons/0001-four-ip-settings.html"
    },
    {
      track: "it", num: "0002", date: "2026-09-27", covers: 1,
      title: "TCP, UDP and the ports they deliver to",
      path: "it/lessons/0002-tcp-udp-ports.html"
    },
    {
      track: "it", num: "0003", date: "2026-09-28", covers: 0,
      title: "Web and remote access ports",
      path: "it/lessons/0003-web-remote-ports.html"
    },
    {
      track: "it", num: "0004", date: "2026-09-29", covers: 0,
      title: "Email, DNS and DHCP ports",
      path: "it/lessons/0004-email-dns-dhcp-ports.html"
    },
    {
      track: "it", num: "0005", date: "2026-09-30", covers: 1,
      title: "File sharing and directory ports",
      path: "it/lessons/0005-file-sharing-directory-ports.html"
    },
    {
      track: "it", num: "0006", date: "2026-10-01", covers: 0,
      title: "Wi-Fi bands and channels",
      path: "it/lessons/0006-wifi-bands-channels.html"
    },
    {
      track: "it", num: "0007", date: "2026-10-02", covers: 0,
      title: "802.11 Wi-Fi standards",
      path: "it/lessons/0007-wifi-standards.html"
    },
    {
      track: "it", num: "0008", date: "2026-10-03", covers: 0,
      title: "Weekly quiz: Sep 26 – Oct 2",
      path: "it/lessons/0008-week-quiz-2026-10-03.html"
    },
    {
      track: "it", num: "0009", date: "2026-10-04", covers: 1,
      title: "Bluetooth, NFC, RFID and fixed wireless",
      path: "it/lessons/0009-bluetooth-nfc-rfid-fixed-wireless.html"
    },
    {
      track: "it", num: "0010", date: "2026-10-05", covers: 0,
      title: "Server roles: who hands out what",
      path: "it/lessons/0010-server-roles.html"
    },
    {
      track: "it", num: "0011", date: "2026-10-06", covers: 1,
      title: "Middleboxes and things you can't patch",
      path: "it/lessons/0011-appliances-scada-iot.html"
    },
    {
      track: "it", num: "0012", date: "2026-10-07", covers: 0,
      title: "DNS records: what a name can answer",
      path: "it/lessons/0012-dns-records.html"
    },
    {
      track: "it", num: "0013", date: "2026-10-08", covers: 1,
      title: "SPF, DKIM and DMARC: proving mail is really yours",
      path: "it/lessons/0013-spf-dkim-dmarc.html"
    },
    {
      track: "it", num: "0014", date: "2026-10-09", covers: 1,
      title: "DHCP scopes and leases: who gets which address",
      path: "it/lessons/0014-dhcp-scopes-leases.html"
    },
    {
      track: "it", num: "0015", date: "2026-10-10", covers: 0,
      title: "Weekly quiz: Oct 4 – Oct 9",
      path: "it/lessons/0015-week-quiz-2026-10-10.html"
    },
    {
      track: "it", num: "0016", date: "2026-10-11", covers: 1,
      title: "VLANs and VPNs: splitting one network, joining distant ones",
      path: "it/lessons/0016-vlans-vpns.html"
    },
    {
      track: "it", num: "0017", date: "2026-10-12", covers: 1,
      title: "Network types: from your desk to the other side of the world",
      path: "it/lessons/0017-network-types.html"
    },
    {
      track: "it", num: "0018", date: "2026-10-13", covers: 1,
      title: "Internet connections: six ways to reach the WAN",
      path: "it/lessons/0018-internet-connection-types.html"
    },
    {
      track: "it", num: "0019", date: "2026-10-14", covers: 1,
      title: "Network tools: what's in the technician's bag",
      path: "it/lessons/0019-network-tools.html"
    },
    {
      track: "it", num: "0020", date: "2026-10-15", covers: 0,
      title: "Network devices: who forwards what, and how",
      path: "it/lessons/0020-network-devices-switch-router-ap.html"
    },
    {
      track: "it", num: "0021", date: "2026-10-16", covers: 1,
      title: "Power, modems and the NIC: the ends of the cable",
      path: "it/lessons/0021-poe-modems-ont-nic.html"
    },
    {
      track: "it", num: "0022", date: "2026-10-17", covers: 0,
      title: "Weekly quiz: Oct 11 – Oct 16",
      path: "it/lessons/0022-week-quiz-2026-10-17.html"
    },
    {
      track: "it", num: "0023", date: "2026-10-18", covers: 0,
      title: "Laptop batteries, keyboards and SSDs: the parts you'll actually swap",
      path: "it/lessons/0023-laptop-batteries-keyboards-ssd.html"
    },
    {
      track: "it", num: "0024", date: "2026-10-19", covers: 1,
      title: "NFC, cameras and microphones: the laptop's senses",
      path: "it/lessons/0024-laptop-nfc-cameras-microphones.html"
    },
    {
      track: "it", num: "0025", date: "2026-10-20", covers: 1,
      title: "Tethers, hotspots and plugs: connecting a phone",
      path: "it/lessons/0025-connecting-mobile-devices.html"
    },
    {
      track: "it", num: "0026", date: "2026-10-21", covers: 1,
      title: "Pens, headsets and docks: what plugs into a mobile device",
      path: "it/lessons/0026-mobile-device-accessories.html"
    },
    {
      track: "it", num: "0027", date: "2026-10-22", covers: 1,
      title: "Cells, SIMs and satellites: the networks a phone lives on",
      path: "it/lessons/0027-mobile-device-networks.html"
    },
    {
      track: "it", num: "0028", date: "2026-10-23", covers: 1,
      title: "Whose phone, whose data: mobile device management",
      path: "it/lessons/0028-mobile-device-management.html"
    },
    {
      track: "it", num: "0029", date: "2026-10-24", covers: 0,
      title: "Weekly quiz: Oct 18 – Oct 23",
      path: "it/lessons/0029-week-quiz-2026-10-24.html"
    },
    {
      track: "it", num: "0030", date: "2026-10-25", covers: 1,
      title: "A computer inside a computer: why we run virtual machines",
      path: "it/lessons/0030-virtualization-concepts.html"
    },
    {
      track: "it", num: "0031", date: "2026-10-26", covers: 1,
      title: "Where the hypervisor lives: type 1, type 2, VDI and containers",
      path: "it/lessons/0031-virtualization-services.html"
    },
    {
      track: "it", num: "0032", date: "2026-10-27", covers: 1,
      title: "Whose cloud, and how much of it: deployment and service models",
      path: "it/lessons/0032-cloud-models.html"
    },
    {
      track: "it", num: "0033", date: "2026-10-28", covers: 1,
      title: "Pay for what you use, grow when you need it: cloud characteristics",
      path: "it/lessons/0033-cloud-characteristics.html"
    },
    {
      track: "it", num: "0034", date: "2026-10-29", covers: 1,
      title: "Where the light comes from: LCD, OLED, Mini-LED and touchscreens",
      path: "it/lessons/0034-display-types.html"
    },
    {
      track: "it", num: "0035", date: "2026-10-30", covers: 1,
      title: "How many, how close, how fast, how colorful: display attributes",
      path: "it/lessons/0035-display-attributes.html"
    },
    {
      track: "it", num: "0036", date: "2026-10-31", covers: 0,
      title: "Weekly quiz: Oct 25 – Oct 30",
      path: "it/lessons/0036-week-quiz-2026-10-31.html"
    },
    {
      track: "it", num: "0037", date: "2026-11-01", covers: 1,
      title: "Twisted, shielded, buried or in the ceiling: network cables",
      path: "it/lessons/0037-network-cables-twisted-pair.html"
    },
    {
      track: "it", num: "0038", date: "2026-11-02", covers: 1,
      title: "Eight wires, two orders: T568A and T568B",
      path: "it/lessons/0038-568a-568b-colors.html"
    },
    {
      track: "it", num: "0039", date: "2026-11-03", covers: 1,
      title: "Light instead of electricity: optical fiber",
      path: "it/lessons/0039-optical-fiber.html"
    },
    {
      track: "it", num: "0040", date: "2026-11-04", covers: 1,
      title: "Same plug, different cable: USB, Thunderbolt and serial",
      path: "it/lessons/0040-peripheral-cables-usb-thunderbolt-serial.html"
    },
    {
      track: "it", num: "0041", date: "2026-11-05", covers: 1,
      title: "From analog to all-in-one: VGA, DVI, HDMI, DisplayPort and USB-C",
      path: "it/lessons/0041-video-cables-hdmi-displayport-dvi-vga.html"
    },
    {
      track: "it", num: "0042", date: "2026-11-06", covers: 1,
      title: "Inside the case and just outside it: SATA and eSATA",
      path: "it/lessons/0042-storage-cables-sata-esata.html"
    },
    {
      track: "it", num: "0043", date: "2026-11-07", covers: 0,
      title: "Weekly quiz: Nov 1 – Nov 6",
      path: "it/lessons/0043-week-quiz-2026-11-07.html"
    },
    {
      track: "it", num: "0044", date: "2026-11-08", covers: 1,
      title: "When the plug doesn't fit: adapters and converters",
      path: "it/lessons/0044-adapters-and-converters.html"
    },
    {
      track: "it", num: "0045", date: "2026-11-09", covers: 1,
      title: "Name that plug: copper connectors",
      path: "it/lessons/0045-copper-connectors.html"
    },
    {
      track: "it", num: "0046", date: "2026-11-10", covers: 1,
      title: "Twist, push, click: fiber connectors",
      path: "it/lessons/0046-fiber-connectors.html"
    },
    {
      track: "it", num: "0047", date: "2026-11-11", covers: 1,
      title: "Sticks of memory: DIMM, SO-DIMM and DDR",
      path: "it/lessons/0047-memory-overview-dimm-ddr.html"
    },
    {
      track: "it", num: "0048", date: "2026-11-12", covers: 1,
      title: "Catch the flipped bit: parity, ECC and memory channels",
      path: "it/lessons/0048-memory-technologies-ecc-channels.html"
    },
    {
      track: "it", num: "0049", date: "2026-11-13", covers: 0,
      title: "Spinning or solid: HDDs, SSDs and how they connect",
      path: "it/lessons/0049-storage-devices-hdd-ssd-interfaces.html"
    },
    {
      track: "it", num: "0050", date: "2026-11-14", covers: 0,
      title: "Weekly quiz: Nov 8 – Nov 13",
      path: "it/lessons/0050-week-quiz-2026-11-14.html"
    },
    {
      track: "it", num: "0051", date: "2026-11-15", covers: 1,
      title: "Small slots, pocket drives and discs: M.2, flash and optical",
      path: "it/lessons/0051-m2-msata-flash-optical.html"
    },
    {
      track: "it", num: "0052", date: "2026-11-16", covers: 1,
      title: "Many drives, one volume: RAID 0, 1, 5, 6 and 10",
      path: "it/lessons/0052-raid-levels.html"
    },
    {
      track: "it", num: "0053", date: "2026-11-17", covers: 1,
      title: "Big, medium, tiny: motherboard form factors",
      path: "it/lessons/0053-motherboard-form-factors.html"
    },
    {
      track: "it", num: "0054", date: "2026-11-18", covers: 1,
      title: "Power, ports and pins: motherboard connections",
      path: "it/lessons/0054-motherboard-power-headers-tpm.html"
    },
    {
      track: "it", num: "0055", date: "2026-11-19", covers: 1,
      title: "Lanes, not length: PCI and PCIe expansion slots",
      path: "it/lessons/0055-motherboard-expansion-slots-pcie.html"
    },
    {
      track: "it", num: "0056", date: "2026-11-20", covers: 1,
      title: "Match the socket: motherboard and CPU compatibility",
      path: "it/lessons/0056-motherboard-cpu-compatibility.html"
    },
    {
      track: "it", num: "0057", date: "2026-11-21", covers: 0,
      title: "Weekly quiz: Nov 15 – Nov 20",
      path: "it/lessons/0057-week-quiz-2026-11-21.html"
    },
    {
      track: "it", num: "0058", date: "2026-11-22", covers: 1,
      title: "The first code that runs: the BIOS and UEFI",
      path: "it/lessons/0058-the-bios-uefi.html"
    },
    {
      track: "it", num: "0059", date: "2026-11-23", covers: 1,
      title: "Five switches in the firmware: BIOS settings",
      path: "it/lessons/0059-bios-settings.html"
    },
    {
      track: "it", num: "0060", date: "2026-11-24", covers: 1,
      title: "One device or many: TPM and HSM",
      path: "it/lessons/0060-hsm-and-tpm.html"
    },
    {
      track: "it", num: "0061", date: "2026-11-25", covers: 1,
      title: "What the processor can do: CPU features",
      path: "it/lessons/0061-cpu-features.html"
    },
    {
      track: "it", num: "0062", date: "2026-11-26", covers: 1,
      title: "Adding a capability: expansion cards",
      path: "it/lessons/0062-expansion-cards.html"
    },
    {
      track: "it", num: "0063", date: "2026-11-27", covers: 1,
      title: "Moving heat out: fans, heat sinks and liquid cooling",
      path: "it/lessons/0063-cooling.html"
    },
    {
      track: "it", num: "0064", date: "2026-11-28", covers: 0,
      title: "Weekly quiz: Nov 22 – Nov 27",
      path: "it/lessons/0064-week-quiz-2026-11-28.html"
    },
    {
      track: "it", num: "0065", date: "2026-11-29", covers: 1,
      title: "Wall power to chip power: the power supply",
      path: "it/lessons/0065-computer-power-supplies.html"
    },
    {
      track: "it", num: "0066", date: "2026-11-30", covers: 0,
      title: "Out of the box and onto the network: setting up a printer",
      path: "it/lessons/0066-multifunction-devices-setup.html"
    },
    {
      track: "it", num: "0067", date: "2026-12-01", covers: 1,
      title: "Who printed that? Printer settings, security and scan-to",
      path: "it/lessons/0067-multifunction-devices-settings-security-scan.html"
    },
    {
      track: "it", num: "0068", date: "2026-12-02", covers: 0,
      title: "Follow the paper: the parts inside a laser printer",
      path: "it/lessons/0068-laser-printer-parts.html"
    },
    {
      track: "it", num: "0069", date: "2026-12-03", covers: 1,
      title: "Seven steps to a page: the laser imaging process",
      path: "it/lessons/0069-laser-imaging-process.html"
    },
    {
      track: "it", num: "0070", date: "2026-12-04", covers: 1,
      title: "Keep it printing: laser printer maintenance",
      path: "it/lessons/0070-laser-printer-maintenance.html"
    },
    {
      track: "it", num: "0071", date: "2026-12-05", covers: 0,
      title: "Weekly quiz: Nov 29 – Dec 4",
      path: "it/lessons/0071-week-quiz-2026-12-05.html"
    },
    {
      track: "it", num: "0072", date: "2026-12-06", covers: 1,
      title: "Tiny drops, moving head: inkjet printers",
      path: "it/lessons/0072-inkjet-printers.html"
    },
    {
      track: "it", num: "0073", date: "2026-12-07", covers: 1,
      title: "Check, clean, align: inkjet printer maintenance",
      path: "it/lessons/0073-inkjet-printer-maintenance.html"
    },
    {
      track: "it", num: "0074", date: "2026-12-08", covers: 1,
      title: "Heat, not ink: thermal printers",
      path: "it/lessons/0074-thermal-printers.html"
    },
    {
      track: "it", num: "0075", date: "2026-12-09", covers: 1,
      title: "Paper, swab, sweep: thermal printer maintenance",
      path: "it/lessons/0075-thermal-printer-maintenance.html"
    },
    {
      track: "it", num: "0076", date: "2026-12-10", covers: 1,
      title: "Pins, ribbon, holes: impact printers",
      path: "it/lessons/0076-impact-printers.html"
    },
    {
      track: "it", num: "0077", date: "2026-12-11", covers: 1,
      title: "Ribbon, head, paper: impact printer maintenance",
      path: "it/lessons/0077-impact-printer-maintenance.html"
    },
    {
      track: "it", num: "0078", date: "2026-12-12", covers: 0,
      title: "Weekly quiz: Dec 6 – Dec 11",
      path: "it/lessons/0078-week-quiz-2026-12-12.html"
    },
    {
      track: "it", num: "0079", date: "2026-12-13", covers: 0,
      title: "Beeps, blue screens, black screens: where did startup stop?",
      path: "it/lessons/0079-beeps-blue-screens-black-screens.html"
    },
    {
      track: "it", num: "0080", date: "2026-12-14", covers: 1,
      title: "Dead, slow, hot: no power, sluggish PCs and overheating",
      path: "it/lessons/0080-no-power-sluggish-overheating.html"
    },
    {
      track: "it", num: "0081", date: "2026-12-15", covers: 0,
      title: "Clicks, grinds and missing drives",
      path: "it/lessons/0081-clicks-grinds-missing-drives.html"
    },
    {
      track: "it", num: "0082", date: "2026-12-16", covers: 1,
      title: "Corrupt files, slow drives and broken RAID",
      path: "it/lessons/0082-corruption-slow-drives-raid.html"
    },
    {
      track: "it", num: "0083", date: "2026-12-17", covers: 0,
      title: "No signal, fuzzy text, flicker and wrong colors",
      path: "it/lessons/0083-no-signal-fuzzy-flicker-color.html"
    },
    {
      track: "it", num: "0084", date: "2026-12-18", covers: 1,
      title: "Projector bulbs, burn-in, dead pixels, dim screens and no sound",
      path: "it/lessons/0084-projectors-burn-in-pixels-dim-audio.html"
    },
    {
      track: "it", num: "0085", date: "2026-12-19", covers: 0,
      title: "Weekly quiz: Dec 13 – Dec 18",
      path: "it/lessons/0085-week-quiz-2026-12-19.html"
    },
    {
      track: "it", num: "0086", date: "2026-12-20", covers: 0,
      title: "Worn and swollen batteries, bad charging, heat and water",
      path: "it/lessons/0086-mobile-battery-charging-heat-liquid.html"
    },
    {
      track: "it", num: "0087", date: "2026-12-21", covers: 1,
      title: "Cracked screens, dead touch and cursor drift",
      path: "it/lessons/0087-broken-screens-digitizer-cursor-drift.html"
    },
    {
      track: "it", num: "0088", date: "2026-12-22", covers: 0,
      title: "No connection, limited connection, Wi-Fi drops and slow speeds",
      path: "it/lessons/0088-no-connection-limited-wifi-drops-slow.html"
    },
    {
      track: "it", num: "0089", date: "2026-12-23", covers: 1,
      title: "Jitter, latency, choppy calls, port flapping and interference",
      path: "it/lessons/0089-jitter-latency-voip-port-flapping-interference.html"
    },
    {
      track: "it", num: "0090", date: "2026-12-24", covers: 0,
      title: "Lines, specks, echoes, fading, smears and garbled print",
      path: "it/lessons/0090-lines-specks-echoes-fading-smears-garbled.html"
    },
    {
      track: "it", num: "0091", date: "2026-12-25", covers: 1,
      title: "Jams, misfeeds, grinding, wrong paper size and a stuck print queue",
      path: "it/lessons/0091-jams-misfeeds-grinding-paper-size-print-queue.html"
    },
    {
      track: "it", num: "0092", date: "2026-12-26", covers: 0,
      title: "Weekly quiz: Dec 20 – Dec 25",
      path: "it/lessons/0092-week-quiz-2026-12-26.html"
    },
    {
      track: "it", num: "0093", date: "2026-12-27", covers: 1,
      title: "The exam itself: questions, timing, scoring and a plan",
      path: "it/lessons/0093-how-to-pass-core-1.html"
    },
    {
      track: "it", num: "0094", date: "2026-12-28", covers: 0,
      title: "Random shutdowns, a burning smell and swollen capacitors",
      path: "it/lessons/0094-random-shutdowns-burning-smell-swollen-capacitors.html"
    },
    {
      track: "it", num: "0095", date: "2026-12-29", covers: 0,
      title: "The clock is wrong: CMOS battery, time sync and failed sign-ins",
      path: "it/lessons/0095-wrong-date-time-cmos-battery.html"
    },
    {
      track: "it", num: "0096", date: "2026-12-30", covers: 0,
      title: "The name won't resolve: wrong DNS server, stale cache and the hosts file",
      path: "it/lessons/0096-names-wont-resolve-dns-server-cache-hosts.html"
    },
    {
      track: "app", num: "0001", date: "2026-09-28", covers: 0,
      title: "Build review: types are a promise, not a check",
      path: "app-building/lessons/0001-build-review-2026-09-28.html"
    },
    {
      track: "app", num: "0002", date: "2026-10-05", covers: 0,
      title: "Build review: filtering like LINQ (filter, some, every)",
      path: "app-building/lessons/0002-build-review-2026-10-05.html"
    },
    {
      track: "app", num: "0003", date: "2026-10-12", covers: 0,
      title: "Build review: copy, don't change (how the filter panel holds its state)",
      path: "app-building/lessons/0003-build-review-2026-10-12.html"
    },
    {
      track: "app", num: "0004", date: "2026-10-19", covers: 0,
      title: "Build review: components are functions (props and children in the Info popover)",
      path: "app-building/lessons/0004-build-review-2026-10-19.html"
    },
    {
      track: "app", num: "0005", date: "2026-10-26", covers: 0,
      title: "Build review: the zero trap (conditional rendering with ?: and &&)",
      path: "app-building/lessons/0005-build-review-2026-10-26.html"
    },
    {
      track: "app", num: "0006", date: "2026-11-02", covers: 0,
      title: "Build review: test it like a user (render, getByRole and fireEvent)",
      path: "app-building/lessons/0006-build-review-2026-11-02.html"
    },
    {
      track: "app", num: "0007", date: "2026-11-09", covers: 0,
      title: "Build review: lists need keys (.map() and key)",
      path: "app-building/lessons/0007-build-review-2026-11-09.html"
    },
    {
      track: "app", num: "0008", date: "2026-11-16", covers: 0,
      title: "Build review: reading package.json (scripts, dependencies and the lockfile)",
      path: "app-building/lessons/0008-build-review-2026-11-16.html"
    },
    {
      track: "app", num: "0009", date: "2026-11-23", covers: 0,
      title: "Build review: import and export (how the files find each other)",
      path: "app-building/lessons/0009-build-review-2026-11-23.html"
    },
    {
      track: "app", num: "0010", date: "2026-11-30", covers: 0,
      title: "Build review: three ways a fetch fails (promises in App.tsx)",
      path: "app-building/lessons/0010-build-review-2026-11-30.html"
    },
    {
      track: "app", num: "0011", date: "2026-12-07", covers: 0,
      title: "Build review: one list, two jobs (as const and types made from data)",
      path: "app-building/lessons/0011-build-review-2026-12-07.html"
    },
    {
      track: "app", num: "0012", date: "2026-12-14", covers: 0,
      title: "Build review: maybe it's there (?. and ...rest in the filter count)",
      path: "app-building/lessons/0012-build-review-2026-12-14.html"
    },
    {
      track: "app", num: "0013", date: "2026-12-21", covers: 0,
      title: "Build review: unique and sorted (flatMap, Set and sort in the dropdowns)",
      path: "app-building/lessons/0013-build-review-2026-12-21.html"
    },
    {
      track: "app", num: "0014", date: "2026-12-28", covers: 0,
      title: "Build review: functions that make functions (fixed(3)(…), closures and onClick)",
      path: "app-building/lessons/0014-build-review-2026-12-28.html"
    }
  ]
};
