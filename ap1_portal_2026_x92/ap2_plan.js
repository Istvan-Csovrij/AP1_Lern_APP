/**
 * PERSÖNLICHER AP2-LERNPLAN (FIAE – Baden-Württemberg / IHK Region Stuttgart)
 * Start: Sa 12.12.2026 | Ziel: Schriftliche AP2 ab Mo 03.05.2027 + Projektarbeit
 * Programmiersprache: Python | Inkl. 4 Wochen Puffer, Wiederholung & Simulation
 */

const AP2_PLAN_STORAGE_KEY = "ap2_personal_plan_v2";

const AP2_AREA_STYLES = {
    pb2: {
        label: "PB 2 • Planen (10 %)",
        accent: "#4f46e5",
        bg: "#eef2ff",
        border: "#c7d2fe",
        badgeBg: "#e0e7ff",
        badgeText: "#312e81"
    },
    pb3: {
        label: "PB 3 • Algorithmen (10 %)",
        accent: "#0891b2",
        bg: "#ecfeff",
        border: "#a5f3fc",
        badgeBg: "#cffafe",
        badgeText: "#164e63"
    },
    pb4: {
        label: "PB 4 • WiSo BW (10 %)",
        accent: "#db2777",
        bg: "#fdf2f8",
        border: "#fbcfe8",
        badgeBg: "#fce7f3",
        badgeText: "#831843"
    },
    mixed: {
        label: "PB 2 & PB 3 • Kombi (20 %)",
        accent: "#7c3aed",
        bg: "#f5f3ff",
        border: "#ddd6fe",
        badgeBg: "#ede9fe",
        badgeText: "#5b21b6"
    },
    project: {
        label: "Projektarbeit • 50 %!",
        accent: "#d97706",
        bg: "#fffbeb",
        border: "#fde68a",
        badgeBg: "#fef3c7",
        badgeText: "#92400e"
    },
    endspurt: {
        label: "Endspurt & Simulation",
        accent: "#059669",
        bg: "#ecfdf5",
        border: "#a7f3d0",
        badgeBg: "#d1fae5",
        badgeText: "#065f46"
    }
};

const AP2_STATUS_META = {
    open: { icon: "⬜", label: "Offen", color: "#64748b", bg: "#f1f5f9", border: "#cbd5e1" },
    red: { icon: "🔴", label: "Lücken", color: "#b91c1c", bg: "#fef2f2", border: "#fecaca" },
    yellow: { icon: "🟡", label: "Ansatz sitzt", color: "#b45309", bg: "#fffbeb", border: "#fde68a" },
    green: { icon: "🟢", label: "Prüfungsreif", color: "#047857", bg: "#ecfdf5", border: "#a7f3d0" }
};

const AP2_PERSONAL_TILES = [
    {
        id: "K01",
        code: "K01",
        title: "Algorithmen (Python), Struktogramme & Trace",
        shortTitle: "Python & Struktogramme",
        area: "pb3",
        areaLabel: "PB 3 • Algorithmen (FA 234)",
        priority: "🔥 Hoch",
        weeks: "Start-WE (12.12.) – KW 51 (20.12.)",
        summary: "Sicher einsteigen mit Python-Funktionen, DIN-66261-Struktogrammen und fehlerfreien Whitebox-Schreibtischtests.",
        goals: [
            "Python-Grundlagen sicher schreiben: def-Funktionen, Listen, for/while-Schleifen, if/elif/else",
            "Struktogramm (DIN 66261) sauber lesen, ergänzen und selbst zeichnen (inkl. Zähl-, kopf-/fußgesteuerter Schleife)",
            "Whitebox-Schreibtischtest (Trace-Tabelle) Schritt für Schritt fehlerfrei durchrechnen (inkl. Schleifenende & //)",
            "Standard-Aufgabe in Python: CSV-Zeilen parsen (split(';')), leere/NULL-Werte abfangen und boolesche Rückgaben liefern"
        ],
        materials: [
            "Sommer 2023 Algorithmen → Aufg. 2 (TempWert-Struktogramm, Whitebox Anlage 4 & Erweiterung Anlage 5)",
            "Winter 2023/24 Algorithmen → Aufg. 2.1 (Menüsteuerung als Struktogramm DIN 66261)",
            "AP1 Sommer 2026 (SoftTech) → Aufg. 4.1 (pruefeFehlendenPreis mit bestpos.csv in Python lösen)",
            "Moodle-LZK LF11a (Aufgaben 01–10) & LF09 (Struktogramm vs. PAP)"
        ],
        criteria: "Aufgabe 4.1 (pruefeFehlendenPreis) in Python + W2023/24 Struktogramm 2.1 + S2023 Whitebox-Test ohne Hilfe mit ≥ 70 % gelöst.",
        actions: [
            { label: "💻 PB 3 Algorithmen üben", type: "theme", target: "pb3-fiae-algo" },
            { label: "📐 Diagramm-Board (Struktogramm)", type: "url", target: "whiteboard.html?v=176" },
            { label: "📄 BaWü PDFs öffnen", type: "tab", target: "files" }
        ]
    },
    {
        id: "K02",
        code: "K02",
        title: "Datenbank-Design: ERM, Relationenmodell & 1.–3. NF",
        shortTitle: "ERM & Normalisierung",
        area: "pb2",
        areaLabel: "PB 2 • Planen (FA 234)",
        priority: "🔥 Hoch",
        weeks: "KW 52 – KW 53 (21.12. – 03.01. • leicht)",
        summary: "Ruhige Feiertags-Etappe: Anomalien erkennen, Tabellen sauber normalisieren und ERMs verlustfrei in PK/FK-Relationen übersetzen.",
        goals: [
            "Anomalien erklären können (Einfüge-, Änderungs-, Löschanomalie & Redundanzen)",
            "1., 2. und 3. Normalform (1NF, 2NF, 3NF) sicher unterscheiden und schrittweise auf CSV/Tabellen anwenden",
            "ERM sicher lesen: Entitäten, Attribute, Kardinalitäten (1:1, 1:n, m:n) & Beziehungsattribute (z. B. Note, Menge)",
            "ERM in Relationenschreibweise überführen (PK, FK, Auflösung von m:n-Beziehungen in Zwischentabellen)"
        ],
        materials: [
            "Sommer 2023 Planen → Aufg. 2.1 & 2.2 (Anomalien + ERM Anlage 3 in Relationenschreibweise)",
            "Winter 2023/24 Planen → Aufg. 2.1 (Klasse–Schüler–Fach–Note in Relationenschreibweise)",
            "AP1 Sommer 2026 → Aufg. 5.1 (bestpos.csv normalisieren & Relationenmodell)",
            "Moodle-LZK LF-VT4V2 (Karten zu Normalisierung, Schlüsseln & Schemata)"
        ],
        criteria: "bestpos.csv (AP1 5.1) + ERM aus S2023 (2.2) + ERM aus W2023/24 (2.1) mit eindeutigen Primär- und Fremdschlüsseln aufgelöst.",
        actions: [
            { label: "🏗️ PB 2 Softwareprodukt üben", type: "theme", target: "pb2-fiae-software" },
            { label: "📐 Diagramm-Board (ERM)", type: "url", target: "whiteboard.html?v=176" }
        ]
    },
    {
        id: "K03",
        code: "K03",
        title: "SQL sicher anwenden (DDL, DML, JOIN & GROUP BY)",
        shortTitle: "SQL & Joins",
        area: "pb2",
        areaLabel: "PB 2 • Planen (FA 234)",
        priority: "🔥 Hoch",
        weeks: "KW 01 – KW 02 (04.01. – 17.01.)",
        summary: "Tabellen erstellen, ändern, befüllen und typische BW-Abfragen mit Mehrfach-JOINs, Aggregation und HAVING handschriftlich sicher formulieren.",
        goals: [
            "DDL: CREATE TABLE (Datentypen, PRIMARY KEY, FOREIGN KEY ... REFERENCES, NOT NULL) & ALTER TABLE ... ADD COLUMN",
            "DML: INSERT INTO ... VALUES, UPDATE ... SET ... WHERE, DELETE FROM ... WHERE",
            "DQL: SELECT, WHERE, IS NULL / IS NOT NULL, ORDER BY ... ASC/DESC, DISTINCT",
            "Verknüpfung & Aggregation: INNER JOIN / LEFT JOIN, COUNT(), SUM(), AVG(), GROUP BY & HAVING (vs. WHERE!)"
        ],
        materials: [
            "Winter 2023/24 Planen → Aufg. 2.2.1–2.2.5 (CREATE TABLE, FK per ALTER, HAVING COUNT(*) < 5, INSERT)",
            "Sommer 2023 Planen → Aufg. 2.3–2.5 (ALTER TABLE, Mehrfach-JOIN, COUNT + GROUP BY)",
            "AP1 Sommer 2026 → Aufg. 5.2.1–5.2.3 (ORDER BY DESC, COUNT, IS NULL)",
            "Praxis-DBs im DL-Paket LF 5 (fahrtenverwaltung.db, aktienverwaltung.db) + LZK LF05 / LF-VT4V2"
        ],
        criteria: "Alle SQL-Aufgaben aus S2023 (2.3–2.5), W2023/24 (2.2.1–2.2.5) und AP1 (5.2) sauber auf Papier formuliert.",
        actions: [
            { label: "💻 SQL & Algorithmen üben", type: "theme", target: "pb3-fiae-algo" },
            { label: "📖 SQL-Fallstudie im Hub (PB 3)", type: "tab", target: "pb3" }
        ]
    },
    {
        id: "K04",
        code: "K04",
        title: "OOP (Python), Vererbung, Polymorphie, UML & Patterns",
        shortTitle: "OOP, UML & Patterns",
        area: "mixed",
        areaLabel: "PB 2 & PB 3 • Kombi (FA 234)",
        priority: "🔥 Hoch",
        weeks: "KW 03 – KW 04 (18.01. – 31.01.)",
        summary: "Klassendiagramme lesen und erweitern, Vererbung und Polymorphie in Python programmieren sowie Observer, Singleton und MVC anwenden.",
        goals: [
            "UML-Klassendiagramme lesen & erweitern: Sichtbarkeiten (+, -, #), statisch, «abstract» & Interface",
            "UML-Beziehungen sicher unterscheiden: Assoziation, Aggregation (leere Raute), Komposition (gefüllt), Vererbung, Multiplizitäten",
            "OOP in Python aus UML-Vorgabe: class Kind(Person), __init__ & super().__init__, Getter/Setter, ABC/@abstractmethod",
            "Polymorphie am konkreten Beispiel sauber erklären (überschriebene Methoden wie __str__ oder istGut)",
            "Entwurfsmuster erkennen, begründen & skizzieren: Observer (Warteliste!), Singleton und MVC"
        ],
        materials: [
            "Winter 2022/23 Planen (SolarTech) → Aufg. 1.1.3, 1.1.4, 1.2 (UML, CsvAnfrage, Polymorphie, Komposition)",
            "Sommer 2023 Planen → Aufg. 1.1–1.2 (Vererbung in Python + Observer-Pattern für Warteliste!)",
            "Winter 2023/24 Planen & Algorithmen → Schulverwaltung (Lehrer) & Kita (Person → Kind / Erzieherin)",
            "Moodle-LZK LF11a (11–22.png zu OOP)"
        ],
        criteria: "1 komplettes UML-Erweiterungsdiagramm + 1 Python-Vererbungsaufgabe + Observer-Muster (S2023 1.2) sicher gemeistert.",
        actions: [
            { label: "🏛️ BW AP2 SolarTech lösen", type: "exam", target: "exam_24" },
            { label: "📐 UML-Modellierung üben", type: "theme", target: "fiae-diagrams" },
            { label: "✏️ Diagramm-Board (UML)", type: "url", target: "whiteboard.html?v=176" }
        ]
    },
    {
        id: "K05",
        code: "K05",
        title: "Datenformate (XML, JSON, CSV), REST-API & Testing",
        shortTitle: "XML/JSON, REST & Testing",
        area: "mixed",
        areaLabel: "PB 2 & PB 3 • Kombi (FA 234)",
        priority: "Mittel",
        weeks: "KW 05 (01.02. – 07.02.) • Start K11.1",
        summary: "XML-Fehler sofort erkennen, JSON/XML/CSV abwägen, REST-Methoden & Statuscodes zuordnen und Testverfahren sauber erklären.",
        goals: [
            "XML Wohlgeformtheit vs. Validität prüfen (Schließtags, Groß-/Kleinschreibung, 1 Wurzelelement, Verschachtelung)",
            "JSON, XML und CSV vergleichen (Vor-/Nachteile, Einsatzgebiete) und Strukturen sicher lesen",
            "REST-API Grundlagen: GET, POST, PUT, PATCH, DELETE, Statuscodes (200, 201, 400, 401, 404, 500) & Zustandslosigkeit",
            "Software-Testing: Blackbox vs. Whitebox, Teststufen (Unit bis Abnahme), Äquivalenzklassen & Grenzwertanalyse"
        ],
        materials: [
            "Winter 2022/23 Planen (SolarTech) → Aufg. 1.1.1 & 1.1.2 (XML-Wohlgeformtheit + JSON-Alternative)",
            "Sommer 2023 Algorithmen → Aufg. 2.5 (4 REST-API-Befehle) & Anlage 2 (Messung.json)",
            "Moodle-LZK LF-VT4V2 (Teststufen/Unittest) & LF08 (Datenqualität)"
        ],
        criteria: "XML-Fehlerliste aus W2022/23 fehlerfrei gefunden, REST-Verben zugeordnet, Teststufen & Whitebox/Blackbox in 3 Sätzen erklärt.",
        actions: [
            { label: "🧪 Software-Testen üben", type: "theme", target: "fiae-testing" },
            { label: "🏛️ SolarTech IT 1 (XML/CSV)", type: "exam", target: "exam_24" }
        ]
    },
    {
        id: "K06",
        code: "K06",
        title: "Webentwicklung BW: HTML5, CSS3, Responsive & fetch()",
        shortTitle: "HTML5, CSS3 & Responsive",
        area: "pb3",
        areaLabel: "PB 3 • Algorithmen (FA 234)",
        priority: "Mittel",
        weeks: "KW 06 (08.02. – 14.02.) • K11.1",
        summary: "Typische Baden-Württemberg-Aufgabe in PB 3: HTML5-Formulare und CSS-Positionierung inkl. @media-Query sauber notieren.",
        goals: [
            "HTML5-Grundgerüst & Formulare aus dem Kopf schreiben (form, input text/email/date/radio/checkbox/submit, select, textarea)",
            "CSS3 Grundlagen & Positionierung: Selektoren, Farben, Schrift, position: absolute/fixed, top/right, Flexbox",
            "Responsive Design mit @media (min-width: 600px) { ... } sicher anwenden",
            "Dynamisches Aktualisieren im Browser: fetch()/AJAX + setInterval() vs. meta-refresh vergleichen"
        ],
        materials: [
            "Sommer 2023 Algorithmen → Aufg. 1.1–1.5 (SmartHome-Seite, Radio-Buttons, fetch/setInterval, @media > 600px)",
            "Winter 2023/24 Algorithmen → Aufg. 1.1 (Kita-Anmeldeformular mit allen Input-Typen)",
            "Nachschlagewerk: Rheinwerk HTML5/CSS3/JS (nur Formular- & CSS-Kapitel)"
        ],
        criteria: "Sowohl das Kita-Formular (W2023/24) als auch die SmartHome-Responsive-Aufgabe (S2023) handschriftlich ohne Syntax-Lücken gelöst.",
        actions: [
            { label: "📄 BaWü PDFs (S23/W23)", type: "tab", target: "files" },
            { label: "💻 PB 3 Algorithmen üben", type: "theme", target: "pb3-fiae-algo" }
        ]
    },
    {
        id: "K07",
        code: "K07",
        title: "Netzwerktechnik FIAE: VLSM, IPv6, DHCP, VLAN, DMZ & VPN",
        shortTitle: "VLSM, IPv6 & Netze",
        area: "pb2",
        areaLabel: "PB 2 • Planen (FA 234)",
        priority: "🔥 Hoch",
        weeks: "KW 08 – KW 09 (22.02. – 07.03.) • nach Puffer 1",
        summary: "Nach Pufferwoche 1: Absteigendes IPv4-VLSM-Subnetting, IPv6-Kurzschreibweise, DHCP (DORA) und DMZ/VPN routiniert berechnen.",
        goals: [
            "IPv4-VLSM-Subnetting (BW-Klassiker!): Netze nach Hostzahl absteigend sortieren (+ Gateway!), Netz-ID, CIDR, erste/letzte IP & Broadcast",
            "IPv6-Adressen: Typen erkennen (Global Unicast, fe80:: Link-Local, ::1), Kurzform schreiben & /64 + Interface-ID bilden",
            "DHCP: 4-Schritt-Ablauf (DORA), Optionen (IP, Maske, Gateway, DNS) & MAC-Reservierung erklären",
            "Netzwerk-Architektur: Switch vs. Router, VLAN (IEEE 802.1q), DMZ-Schutzkonzept, VPN (Site-to-Site vs. End-to-Site)"
        ],
        materials: [
            "Winter 2022/23 Planen (SolarTech) → Aufg. 2 (VLSM-Tabelle Anlage 3, DHCP DORA, Reservierung, Site-to-Site VPN)",
            "Winter 2023/24 Planen → Aufg. 3 (IPv6-Typen, VLSM-Tabelle Anlage 3, DMZ-Erklärung)",
            "AP1 Sommer 2026 → Aufg. 3.4 & 3.5 (IPv6-Konfig Admin-PC :ab:1001, WLAN, IEEE 802.11ax/be, PoE)"
        ],
        criteria: "Beide VLSM-Tabellen (W2022/23 und W2023/24) sowie IPv6-Aufgabe AP1 3.4 komplett ohne Rechenfehler gelöst.",
        actions: [
            { label: "🏛️ SolarTech IT 2 (VLSM) lösen", type: "exam", target: "exam_24" },
            { label: "🌐 IPv4 & IPv6 Trainer", type: "url", target: "rechentrainer.html?topic=ipv4_special_ranges&v=176" }
        ]
    },
    {
        id: "K08",
        code: "K08",
        title: "IT-Sicherheit, Datenschutz, Kryptographie, WLAN & IoT",
        shortTitle: "Security, WLAN & IoT",
        area: "pb3",
        areaLabel: "PB 3 • Algorithmen (FA 234)",
        priority: "Mittel",
        weeks: "KW 10 (08.03. – 14.03.) • K11.2 Start",
        summary: "Schutzziele, Verschlüsselung, WLAN-Sicherheit (WPA2/WPA3/RADIUS), 3-2-1-Backup-Konzepte und IoT-Bitauflösung abdecken.",
        goals: [
            "Schutzziele definieren & Maßnahmen zuordnen: Vertraulichkeit, Integrität, Verfügbarkeit (+ Authentizität)",
            "Verschlüsselung: Symmetrisch vs. Asymmetrisch (Public/Private Key) vs. Hybrid (TLS)",
            "WLAN-Sicherheit: WPA2-PSK vs. WPA2-Enterprise (RADIUS) / WPA3 bewerten und begründen",
            "Backup & Verfügbarkeit: 3-2-1-Backup-Regel, Voll/Inkrementell/Differenziell, Ausfallzeit & RAID 5 vs. 10",
            "Hardware-/IoT-Grundlagen: Binär ↔ Dezimal ↔ Hexadezimal, I2C-Adressierung & Bitauflösung (Spanne / 2^n)"
        ],
        materials: [
            "Sommer 2023 Algorithmen → Aufg. 3 (I2C Binär/Hex, 8-Bit-Auflösung, WPA2-PSK vs. Enterprise/WPA3, MQTT)",
            "AP1 Sommer 2026 → Aufg. 3.3.4 (Backup-Konzept nachholen)",
            "Moodle-LZK LF04 (Verschlüsselung), LF07 (IoT) & LF09"
        ],
        criteria: "Aufgabe 3 aus S2023 komplett gelöst + Backup-Konzept (AP1 3.3.4) mit 3-2-1-Regel sauber formuliert.",
        actions: [
            { label: "💻 PB 3 Themen trainieren", type: "theme", target: "pb3-fiae-algo" },
            { label: "🔢 Binär/Hex Rechentrainer", type: "url", target: "rechentrainer.html?v=176" }
        ]
    },
    {
        id: "K09",
        code: "K09",
        title: "Kaufmännische Rechnung (BAB, Kalkulation, NWA, DB) & PM",
        shortTitle: "BWL, BAB & Netzplan",
        area: "mixed",
        areaLabel: "PB 2 & PB 3 • bis 30 % der Punkte!",
        priority: "🔥 Hoch",
        weeks: "KW 11 – KW 12 (15.03. – 28.03.)",
        summary: "Sichere Rechenpunkte in BW mitnehmen: Angebotsvergleich, Nutzwertanalyse, Deckungsbeitrag/Break-Even, BAB-Zuschlagssätze & Netzplan.",
        goals: [
            "Bezugs-/Angebotskalkulation vorwärts: Listenpreis − Rabatt = ZEP − Skonto = BEP + Bezugskosten = Einstandspreis",
            "Handelskalkulation rückwärts (wie AP1): Barverkaufspreis → Listeneinkaufspreis sicher zurückrechnen",
            "Qualitative Nutzwertanalyse (NWA): Punkte × Gewichtung berechnen und Empfehlung begründen",
            "Deckungsbeitrag & Break-Even: db = p − kv, DB = db × x, BEP = Fixkosten / db (immer auf ganze Personen aufrunden!)",
            "BAB & Zuschlagskalkulation: Gemeinkostenzuschlagssätze & Selbstkosten fehlerfrei berechnen",
            "Projektmanagement: Netzplantechnik (FAZ, FEZ, SAZ, SEZ, Puffer, kritischer Pfad), Scrum vs. Wasserfall"
        ],
        materials: [
            "Winter 2022/23 Planen (SolarTech) → Aufg. 3 (Angebotsvergleich Anlage 4 + NWA Anlage 5 + Datenblatt Anlage 6)",
            "Sommer 2023 Planen → Aufg. 3 (Präsenz vs. Online: Gewinn, Deckungsbeitrag, Break-Even, Zielpreis)",
            "Winter 2023/24 Algorithmen → Aufg. 3 (BAB-Tabelle Anlage 2 + Gemeinkostenzuschläge + Selbstkosten)"
        ],
        criteria: "Alle 3 BW-Rechenaufgaben (W2022/23 NWA, S2023 Deckungsbeitrag, W2023/24 BAB) sauber mit Rechenweg gelöst.",
        actions: [
            { label: "🏛️ SolarTech IT 3 (Kalkulation/NWA)", type: "exam", target: "exam_24" },
            { label: "🧮 Rechentrainer öffnen", type: "url", target: "rechentrainer.html?v=176" }
        ]
    },
    {
        id: "K10",
        code: "K10",
        title: "WiSo Baden-Württemberg (FA 033/3 – offene Aufgaben!)",
        shortTitle: "WiSo BW (offen)",
        area: "pb4",
        areaLabel: "PB 4 • WiSo (FA 033/3 • 60 Min.)",
        priority: "🔥 Hoch",
        weeks: "KW 13 – KW 14 (29.03. – 11.04.)",
        summary: "BW-WiSo ist NICHT Multiple-Choice! Gesetzestexte (BBiG, KSchG, BGB) anwenden, Brutto-Netto rechnen & Gleichgewichtspreis zeichnen.",
        goals: [
            "Ausbildungs- & Arbeitsrecht (BBiG, KSchG, Zeugnis): Pflichten, Kündigungsfristen (§ 22 BBiG), Zeugniscode, § 4 KSchG (3 Wochen)",
            "Tarifrecht & Mitbestimmung: Lohn- vs. Manteltarifvertrag, Tarifbindung, Streik vs. Aussperrung, Betriebsrat (§ 87 / § 102 BetrVG)",
            "Brutto-Netto-Lohnabrechnung: SV-Beiträge hälftig + Zusatzbeitrag + Kinderlosen-Zuschlag + LSt/KiSt (8 % in BW!)",
            "Vertrags- & Kaufrecht (BGB): Antrag/Annahme, Invitatio, Fernabsatz-Widerruf, Eigentumsvorbehalt, Nacherfüllung vorrangig (§ 437)",
            "Markt & Gründung: Angebots-/Nachfragekurve & Gleichgewichtspreis zeichnen, Kapitalbedarf & Einzelunternehmen vs. UG/GmbH"
        ],
        materials: [
            "Sommer 2023 WiSo BW → WK 1 (Tarif, Streik, Brutto-Netto) & WK 2 (Kaufvertrag, Widerruf, Gleichgewichtspreis)",
            "Winter 2023/24 WiSo BW → WK 1 (BBiG, Zeugnis, Eigentumsvorbehalt, Mängel) & WK 2 (Standort-NWA, UG, Kapitalbedarf)",
            "Moodle-Fragen LZK & offizielle Gesetzeslinks im Tab Web-Quellen"
        ],
        criteria: "Beide offenen BW-WiSo-Prüfungen (S2023 und W2023/24) komplett in ausformulierten Antworten + sauberem Rechenweg gelöst.",
        actions: [
            { label: "⚖️ PB 4 WiSo üben", type: "theme", target: "pb4-wiso" },
            { label: "📖 WiSo-Leitfaden & Fallstudie", type: "tab", target: "pb4" },
            { label: "🌐 Gesetzestexte (Web-Quellen)", type: "tab", target: "web" }
        ]
    },
    {
        id: "K11",
        code: "K11",
        title: "Betriebliche Projektarbeit (IHK Stuttgart – 50 % Gesamtnote!)",
        shortTitle: "Projektarbeit (50 %)",
        area: "project",
        areaLabel: "Projekt + Präs./Fachgespräch • 50 %!",
        priority: "🔥🔥 Max",
        weeks: "Parallel ab KW 05 bis Juli 2027",
        summary: "Dein größter Hebel (50 % der Gesamtnote!): Antrag mit exakter 80h-Planung, Doku als PDF ≤ 4 MB, danach 15 Min. Präsentation + 15 Min. Fachgespräch.",
        goals: [
            "K11.1 Projektantrag (Feb./März): FIAE-Thema mit Eigenanteil & Wirtschaftlichkeit wählen, exakt 80h auf Phasen aufteilen",
            "K11.1 7 Pflichtfelder der IHK-Stuttgart-Maske ausfüllen & eigene IHK-Fristen im Portal prüfen",
            "K11.2 Umsetzung & Doku (März–Mai/Juni): Abweichungen zum Antrag begründen, Make-or-Buy/Amortisation & Gantt-Ablauf einbauen",
            "K11.2 Fertige Doku als EINE PDF ≤ 4 MB hochladen + Berichtsheft vollständig führen",
            "K11.3 Präsentation & Fachgespräch (Juni/Juli, 15+15 Min.): Reale Zielgruppe ansprechen, 2× Probevortrag stoppen, Q&A zu OOP/DB/Wirtschaft"
        ],
        materials: [
            "IHK-Stuttgart-Paket: Anforderungen, Pflichtenheft, Bewertungsmatrizen (Doku, Präsentation, Fachgespräch)",
            "Muster: Projektantrag_FIAE_A.pdf, Projektantrag_FIAE_B.pdf & Beispieldokumentation-data.pdf"
        ],
        criteria: "Projektantrag genehmigt, Doku (≤ 4 MB) fristgerecht im IHK-Portal hochgeladen und 2× Probevortrag mit Q&A auf 15 Min. bestanden.",
        actions: [
            { label: "⭐ BaWü FIAE Original-Aufgaben", type: "theme", target: "bawue-fiae" },
            { label: "📄 BW-Archiv & Quellen", type: "tab", target: "files" }
        ]
    },
    {
        id: "K12",
        code: "K12",
        title: "Puffer, Wiederholung & Echtzeit-Prüfungssimulation",
        shortTitle: "Wiederholung & Simulation",
        area: "endspurt",
        areaLabel: "Alle 3 schriftlichen AP2 • Endspurt",
        priority: "🔥 Hoch",
        weeks: "KW 15 – KW 17 (12.04. – 02.05. • 3 volle Wochen!)",
        summary: "Reserviert für Lücken, Wiederholungen und entspannte Prüfungssicherheit: KW 15 Pufferwoche 2, KW 16–17 Wiederholung, Echtzeit-Sims & 2–3 Tage Ruhe-Puffer.",
        goals: [
            "KW 15 (Pufferwoche 2): Alle noch auf 🔴 oder 🟡 stehenden Themen aufholen & 1-Satz-Spickzettel finalisieren",
            "Zeit- und Punktetaktik: Nie an einer 4-Punkte-Aufgabe festbeißen → Richtwert ≈ Punkte × 0,85 Min.",
            "KW 16: Vollständige 90-Min.-Simulation Planen + 90-Min.-Simulation Algorithmen unter Zeitdruck + Fehler-Wiederholung",
            "KW 17: Vollständige 60-Min.-Simulation WiSo + letzte Formel-/Kurz-Wiederholung",
            "KW 17 Ende: Bewusst 2–3 Tage Ruhe-Puffer vor den Klausuren ab 03.05.2027 einhalten (Kopf frei bekommen!)"
        ],
        materials: [
            "Offline vorhanden: Winter 2022/23, Sommer 2023, Winter 2023/24 (Planen, Algorithmen, WiSo)",
            "GFN-Moodle Links (zeitnah lokal speichern): Sommer 2024 & Winter 2024/25 (PB 2, PB 3, PB 4 WiSo BW)"
        ],
        criteria: "In allen drei schriftlichen Teilprüfungen (Planen, Algorithmen, WiSo) unter Echtzeit-Bedingungen sicher ≥ 65 % erreicht.",
        actions: [
            { label: "🔥 Alle AP2 FIAE Aufgaben mixen", type: "theme", target: "ap2-all" },
            { label: "📄 S24 & W24/25 PDFs laden", type: "tab", target: "files" },
            { label: "🏛️ SolarTech Simulation starten", type: "exam", target: "exam_24" }
        ]
    }
];

const AP2_PERSONAL_TIMELINE = [
    // Phase 1: Fundament (ab nächstem Wochenende Sa 12.12.2026)
    { phase: 1, kw: "Start-WE", dates: "12.12. – 13.12.26", startISO: "2026-12-12", endISO: "2026-12-13", focus: "K01 Start: Python & Einstieg", tileId: "K01", k11: "–", goal: "Start-Check, Python-Umgebung & pruefeFehlendenPreis (AP1 4.1)", kind: "tile" },
    { phase: 1, kw: "KW 51", dates: "14.12. – 20.12.26", startISO: "2026-12-14", endISO: "2026-12-20", focus: "K01 Struktogramm (DIN 66261) & Whitebox-Trace", tileId: "K01", k11: "–", goal: "DIN 66261 & Trace-Tabelle (S2023 + W2023/24) → Check K01", kind: "tile" },
    { phase: 1, kw: "KW 52", dates: "21.12. – 27.12.26", startISO: "2026-12-21", endISO: "2026-12-27", focus: "K02 ERM & Normalisierung (Weihnachten – leicht)", tileId: "K02", k11: "–", goal: "Ruhige Woche: 1NF–3NF Grundlagen & 1–2 kurze Übungen, sonst Pause", kind: "light" },
    { phase: 1, kw: "KW 53", dates: "28.12. – 03.01.27", startISO: "2026-12-28", endISO: "2027-01-03", focus: "K02 Relationenmodell (Neujahr – leicht)", tileId: "K02", k11: "–", goal: "bestpos.csv + ERM S2023 & W2023/24 in Relationen → Check K02", kind: "light" },
    { phase: 1, kw: "KW 01", dates: "04.01. – 10.01.27", startISO: "2027-01-04", endISO: "2027-01-10", focus: "K03 SQL Grundlagen (DDL & DML)", tileId: "K03", k11: "–", goal: "CREATE, ALTER, INSERT, SELECT, WHERE, IS NULL", kind: "tile" },
    { phase: 1, kw: "KW 02", dates: "11.01. – 17.01.27", startISO: "2027-01-11", endISO: "2027-01-17", focus: "K03 SQL Joins & Aggregation", tileId: "K03", k11: "–", goal: "JOIN, COUNT, GROUP BY, HAVING → Check K03", kind: "tile" },
    { phase: 1, kw: "KW 03", dates: "18.01. – 24.01.27", startISO: "2027-01-18", endISO: "2027-01-24", focus: "K04 UML & OOP-Basis (Python)", tileId: "K04", k11: "–", goal: "Klassendiagramm-Symbole, Beziehungen & Vererbung", kind: "tile" },
    { phase: 1, kw: "KW 04", dates: "25.01. – 31.01.27", startISO: "2027-01-25", endISO: "2027-01-31", focus: "K04 Polymorphie & Entwurfsmuster", tileId: "K04", k11: "–", goal: "Polymorphie-Code + Observer/Singleton/MVC → Check K04", kind: "tile" },

    // Phase 2: Praxis & Zwischen-Puffer
    { phase: 2, kw: "KW 05", dates: "01.02. – 07.02.27", startISO: "2027-02-01", endISO: "2027-02-07", focus: "K05 XML/JSON/CSV, REST & Testing", tileId: "K05", k11: "K11.1 Projektidee prüfen", goal: "Wohlgeformtheit, REST-Verben, Teststufen → Check K05", kind: "tile" },
    { phase: 2, kw: "KW 06", dates: "08.02. – 14.02.27", startISO: "2027-02-08", endISO: "2027-02-14", focus: "K06 HTML5, CSS3 & Responsive", tileId: "K06", k11: "K11.1 Grobe 80h-Planung", goal: "Formulare + @media (S2023 & W2023/24) → Check K06", kind: "tile" },
    { phase: 2, kw: "KW 07", dates: "15.02. – 21.02.27", startISO: "2027-02-15", endISO: "2027-02-21", focus: "🟡 PUFFERWOCHE 1 (Zwischen-Reserve)", tileId: "K11", k11: "K11.1 Antrag vorschreiben", goal: "Rückstände aus K01–K06 stressfrei aufholen + 1. Kurz-Wiederholung", kind: "buffer" },

    // Phase 3: Netzwerk, Sicherheit, BWL & WiSo
    { phase: 3, kw: "KW 08", dates: "22.02. – 28.02.27", startISO: "2027-02-22", endISO: "2027-02-28", focus: "K07 IPv4-VLSM-Subnetting", tileId: "K07", k11: "K11.1 Antrag Feinschliff", goal: "2 komplette BW-VLSM-Tabellen sicher & fehlerfrei rechnen", kind: "tile" },
    { phase: 3, kw: "KW 09", dates: "01.03. – 07.03.27", startISO: "2027-03-01", endISO: "2027-03-07", focus: "K07 IPv6, DHCP, VLAN, DMZ & VPN", tileId: "K07", k11: "K11.1 Antrag abgeben (prüfen!)", goal: "IPv6 + DORA + DMZ/VPN → Check K07", kind: "tile" },
    { phase: 3, kw: "KW 10", dates: "08.03. – 14.03.27", startISO: "2027-03-08", endISO: "2027-03-14", focus: "K08 IT-Sicherheit, WLAN, Backup & IoT", tileId: "K08", k11: "K11.2 Umsetzung starten", goal: "CIA, WPA2/3, 3-2-1-Backup, Binär/Hex → Check K08", kind: "tile" },
    { phase: 3, kw: "KW 11", dates: "15.03. – 21.03.27", startISO: "2027-03-15", endISO: "2027-03-21", focus: "K09 Kalkulation, NWA & Deckungsbeitrag", tileId: "K09", k11: "K11.2 Umsetzung & Notizen", goal: "Angebotsvergleich, NWA, Deckungsbeitrag & Break-Even", kind: "tile" },
    { phase: 3, kw: "KW 12", dates: "22.03. – 28.03.27", startISO: "2027-03-22", endISO: "2027-03-28", focus: "K09 BAB & Projektmanagement", tileId: "K09", k11: "K11.2 Umsetzung & Tests", goal: "BAB + Selbstkosten + Netzplan → Check K09", kind: "tile" },
    { phase: 3, kw: "KW 13", dates: "29.03. – 04.04.27", startISO: "2027-03-29", endISO: "2027-04-04", focus: "K10 WiSo BW: Arbeitsrecht, Tarif & Lohn", tileId: "K10", k11: "K11.2 Doku-Grundgerüst", goal: "BBiG, KSchG, Tarif, Brutto-Netto (S2023 & W2023/24 WK1)", kind: "tile" },
    { phase: 3, kw: "KW 14", dates: "05.04. – 11.04.27", startISO: "2027-04-05", endISO: "2027-04-11", focus: "K10 WiSo BW: BGB, Markt & Gründung", tileId: "K10", k11: "K11.2 Doku-Entwurf", goal: "Kaufrecht, Gleichgewichtspreis, Kapitalbedarf → Check K10", kind: "tile" },

    // Phase 4: End-Puffer, Wiederholung & Simulation
    { phase: 4, kw: "KW 15", dates: "12.04. – 18.04.27", startISO: "2027-04-12", endISO: "2027-04-18", focus: "🟡 PUFFERWOCHE 2 (End-Reserve & Lücken)", tileId: "K12", k11: "K11.2 Doku ruht kurz/leicht", goal: "Reserve falls etwas nicht geklappt hat! Alle 🔴/🟡 Kacheln auf 🟢 holen", kind: "buffer" },
    { phase: 4, kw: "KW 16", dates: "19.04. – 25.04.27", startISO: "2027-04-19", endISO: "2027-04-25", focus: "🔁 Wiederholung & Simulation 1 (K12)", tileId: "K12", k11: "(Fokus Schriftlich!)", goal: "1× Planen (90 Min.) + 1× Algorithmen (90 Min.) + Fehler-Wiederholung", kind: "review" },
    { phase: 4, kw: "KW 17", dates: "26.04. – 02.05.27", startISO: "2027-04-26", endISO: "2027-05-02", focus: "🔁 Finale Wiederholung, WiSo-Sim & Ruhe-Puffer (K12)", tileId: "K12", k11: "(Fokus Schriftlich!)", goal: "1× WiSo (60 Min.), Formel-/Spickzettel-Wiederholung + 2–3 Tage Ruhe-Puffer!", kind: "review" },
    { phase: 4, kw: "KW 18+", dates: "ab 03.05.2027", startISO: "2027-05-03", endISO: "2027-07-31", focus: "🏆 Schriftliche AP2 → danach K11", tileId: "K11", k11: "K11.2 / K11.3", goal: "Nach den Klausuren 100 % Fokus auf Doku-Abgabe, Präsentation & Fachgespräch!", kind: "exam" }
];

const AP2_TIMELINE_PHASES = [
    { id: 1, title: "Phase 1 • Fundament (Start-WE Sa 12.12. – KW 04)", subtitle: "Python, Struktogramme, ERM, SQL & OOP/UML", accent: "#4f46e5", bg: "#eef2ff", border: "#c7d2fe" },
    { id: 2, title: "Phase 2 • Praxis & Zwischen-Puffer (KW 05 – KW 07)", subtitle: "XML/REST/Testing, HTML5/CSS3 & 1. Pufferwoche + Projektantrag", accent: "#d97706", bg: "#fffbeb", border: "#fde68a" },
    { id: 3, title: "Phase 3 • Netzwerk, Sicherheit, BWL & WiSo (KW 08 – KW 14)", subtitle: "VLSM, IPv6, IT-Sicherheit, Kalkulation/BAB & offenes BW-WiSo", accent: "#0891b2", bg: "#ecfeff", border: "#a5f3fc" },
    { id: 4, title: "Phase 4 • End-Puffer, Wiederholung & Simulation (KW 15 – KW 18+)", subtitle: "3 volle Wochen für Lücken, Wiederholungen, Probeprüfungen & Ruhe-Puffer vor Mai 2027", accent: "#059669", bg: "#ecfdf5", border: "#a7f3d0" }
];

let ap2PlanUiState = {
    view: "tiles",
    filter: "all",
    expandedTile: "K01"
};

function escapeHtmlPlan(str) {
    return String(str == null ? "" : str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function getDefaultAp2PlanState() {
    const status = {};
    AP2_PERSONAL_TILES.forEach(t => { status[t.id] = "open"; });
    return {
        activeTile: "K01",
        status,
        checkedGoals: {},
        notes: {}
    };
}

function loadAp2PlanState() {
    const defaults = getDefaultAp2PlanState();
    try {
        const raw = localStorage.getItem(AP2_PLAN_STORAGE_KEY);
        if (!raw) return defaults;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object") return defaults;
        return {
            activeTile: AP2_PERSONAL_TILES.some(t => t.id === parsed.activeTile) ? parsed.activeTile : defaults.activeTile,
            status: Object.assign({}, defaults.status, parsed.status && typeof parsed.status === "object" ? parsed.status : {}),
            checkedGoals: parsed.checkedGoals && typeof parsed.checkedGoals === "object" ? parsed.checkedGoals : {},
            notes: parsed.notes && typeof parsed.notes === "object" ? parsed.notes : {}
        };
    } catch (e) {
        return defaults;
    }
}

function saveAp2PlanState(state) {
    try {
        localStorage.setItem(AP2_PLAN_STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
        // Ignore storage quota errors in restricted environments
    }
}

function getAp2PlanStats(state) {
    let totalGoals = 0;
    let doneGoals = 0;
    const statusCounts = { green: 0, yellow: 0, red: 0, open: 0 };

    AP2_PERSONAL_TILES.forEach(tile => {
        const st = state.status[tile.id] || "open";
        statusCounts[st] = (statusCounts[st] || 0) + 1;
        tile.goals.forEach((_, idx) => {
            totalGoals++;
            if (state.checkedGoals[`${tile.id}_${idx}`]) doneGoals++;
        });
    });

    const pct = totalGoals > 0 ? Math.round((doneGoals / totalGoals) * 100) : 0;
    return { totalGoals, doneGoals, pct, statusCounts };
}

function getTileProgress(tile, state) {
    const total = tile.goals.length;
    let done = 0;
    tile.goals.forEach((_, idx) => {
        if (state.checkedGoals[`${tile.id}_${idx}`]) done++;
    });
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
}

function getCurrentOrNextTimelineIndex() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const todayISO = `${y}-${m}-${d}`;

    const activeIdx = AP2_PERSONAL_TIMELINE.findIndex(r => todayISO >= r.startISO && todayISO <= r.endISO);
    if (activeIdx !== -1) return { index: activeIdx, type: "current" };

    const nextIdx = AP2_PERSONAL_TIMELINE.findIndex(r => todayISO < r.startISO);
    if (nextIdx !== -1) return { index: nextIdx, type: "upcoming" };

    return { index: AP2_PERSONAL_TIMELINE.length - 1, type: "current" };
}

function updateAp2PlanSidebarCard() {
    const state = loadAp2PlanState();
    const stats = getAp2PlanStats(state);
    const activeTile = AP2_PERSONAL_TILES.find(t => t.id === state.activeTile) || AP2_PERSONAL_TILES[0];
    const activeProg = getTileProgress(activeTile, state);

    const activeEl = document.getElementById("ap2-plan-sidebar-active");
    const progEl = document.getElementById("ap2-plan-sidebar-progress");
    const barEl = document.getElementById("ap2-plan-sidebar-bar");

    if (activeEl) {
        activeEl.textContent = `Aktiv: ${activeTile.code} • ${activeTile.shortTitle} (${activeProg.done}/${activeProg.total})`;
    }
    if (progEl) {
        progEl.textContent = `${stats.doneGoals}/${stats.totalGoals} (${stats.pct}%)`;
    }
    if (barEl) {
        barEl.style.width = `${stats.pct}%`;
    }
}

function matchesTileFilter(tile, filter) {
    if (filter === "all") return true;
    if (filter === "pb2") return tile.area === "pb2" || tile.area === "mixed";
    if (filter === "pb3") return tile.area === "pb3" || tile.area === "mixed";
    if (filter === "pb4") return tile.area === "pb4";
    if (filter === "project") return tile.area === "project" || tile.area === "endspurt";
    return true;
}

function renderTileCard(tile, state) {
    const areaStyle = AP2_AREA_STYLES[tile.area] || AP2_AREA_STYLES.pb2;
    const statusKey = state.status[tile.id] || "open";
    const statusMeta = AP2_STATUS_META[statusKey] || AP2_STATUS_META.open;
    const prog = getTileProgress(tile, state);
    const isActive = state.activeTile === tile.id;
    const isExpanded = ap2PlanUiState.expandedTile === tile.id;

    const statusButtonsHtml = Object.keys(AP2_STATUS_META).map(key => {
        const meta = AP2_STATUS_META[key];
        const selected = statusKey === key;
        return `
            <button type="button"
                onclick="setAp2PlanStatus('${tile.id}', '${key}')"
                title="Status auf '${meta.label}' setzen"
                style="padding: 0.22rem 0.45rem; border-radius: 6px; font-size: 0.78rem; cursor: pointer; font-weight: 700; display: inline-flex; align-items: center; gap: 0.2rem; border: 1.5px solid ${selected ? meta.color : '#e2e8f0'}; background: ${selected ? meta.bg : '#ffffff'}; color: ${selected ? meta.color : '#64748b'};">
                ${meta.icon}
            </button>
        `;
    }).join("");

    const goalsHtml = tile.goals.map((g, idx) => {
        const checked = !!state.checkedGoals[`${tile.id}_${idx}`];
        return `
            <label style="display: flex; align-items: flex-start; gap: 0.55rem; padding: 0.45rem 0.55rem; border-radius: 6px; background: ${checked ? '#f0fdf4' : '#f8fafc'}; border: 1px solid ${checked ? '#bbf7d0' : '#e2e8f0'}; cursor: pointer; font-size: 0.85rem; line-height: 1.4; color: ${checked ? '#166534' : '#1e293b'};">
                <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleAp2PlanGoal('${tile.id}', ${idx})" style="margin-top: 0.18rem; width: 16px; height: 16px; accent-color: #059669; cursor: pointer; flex-shrink: 0;">
                <span style="${checked ? 'text-decoration: line-through; opacity: 0.85;' : ''}">${escapeHtmlPlan(g)}</span>
            </label>
        `;
    }).join("");

    const materialsHtml = tile.materials.map(m => `<li style="margin-bottom: 0.25rem;">${escapeHtmlPlan(m)}</li>`).join("");

    const actionsHtml = (tile.actions || []).map(act => `
        <button type="button"
            onclick="launchAp2PlanAction('${act.type}', '${act.target}')"
            style="padding: 0.35rem 0.65rem; border-radius: 6px; border: 1px solid ${areaStyle.border}; background: ${areaStyle.bg}; color: ${areaStyle.badgeText}; font-size: 0.78rem; font-weight: 700; cursor: pointer;">
            ${escapeHtmlPlan(act.label)}
        </button>
    `).join("");

    const noteVal = escapeHtmlPlan(state.notes[tile.id] || "");

    return `
        <div id="ap2-plan-card-${tile.id}" style="background: #ffffff; border: 2px solid ${isActive ? areaStyle.accent : '#cbd5e1'}; border-left: 5px solid ${areaStyle.accent}; border-radius: 10px; padding: 0.95rem 1rem; box-shadow: ${isActive ? '0 6px 16px rgba(79, 70, 229, 0.14)' : '0 2px 5px rgba(15, 23, 42, 0.04)'}; display: flex; flex-direction: column; gap: 0.65rem;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem; flex-wrap: wrap;">
                <div style="display: flex; align-items: center; gap: 0.4rem; flex-wrap: wrap;">
                    <span style="background: ${areaStyle.accent}; color: #ffffff; padding: 0.18rem 0.5rem; border-radius: 6px; font-weight: 800; font-size: 0.82rem;">${tile.code}</span>
                    <span style="background: ${areaStyle.badgeBg}; color: ${areaStyle.badgeText}; padding: 0.18rem 0.5rem; border-radius: 6px; font-weight: 700; font-size: 0.74rem;">${escapeHtmlPlan(tile.areaLabel)}</span>
                    ${isActive ? '<span style="background: #fef3c7; color: #92400e; border: 1px solid #f59e0b; padding: 0.15rem 0.45rem; border-radius: 999px; font-size: 0.72rem; font-weight: 800;">⭐ AKTIV</span>' : ''}
                </div>
                <span style="font-size: 0.75rem; font-weight: 700; color: #475569; background: #f1f5f9; padding: 0.15rem 0.45rem; border-radius: 6px;">${escapeHtmlPlan(tile.priority)}</span>
            </div>

            <div>
                <h4 style="margin: 0 0 0.25rem 0; font-size: 1.02rem; color: #0f172a; font-weight: 800; line-height: 1.3;">${escapeHtmlPlan(tile.title)}</h4>
                <div style="font-size: 0.78rem; font-weight: 700; color: ${areaStyle.accent}; margin-bottom: 0.3rem;">
                    <i class="fa-regular fa-calendar"></i> ${escapeHtmlPlan(tile.weeks)}
                </div>
                <p style="margin: 0; font-size: 0.83rem; color: #475569; line-height: 1.4;">${escapeHtmlPlan(tile.summary)}</p>
            </div>

            <div>
                <div style="display: flex; justify-content: space-between; font-size: 0.76rem; font-weight: 700; color: #475569; margin-bottom: 0.25rem;">
                    <span>Lernziele: ${prog.done} / ${prog.total} (${prog.pct}%)</span>
                    <span style="color: ${statusMeta.color};">${statusMeta.icon} ${statusMeta.label}</span>
                </div>
                <div style="height: 7px; background: #e2e8f0; border-radius: 999px; overflow: hidden;">
                    <div style="height: 100%; width: ${prog.pct}%; background: ${prog.pct === 100 ? '#10b981' : areaStyle.accent}; transition: width 0.2s ease;"></div>
                </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.4rem; flex-wrap: wrap; border-top: 1px solid #f1f5f9; padding-top: 0.55rem;">
                <div style="display: flex; align-items: center; gap: 0.25rem;">
                    ${statusButtonsHtml}
                </div>
                <div style="display: flex; align-items: center; gap: 0.35rem; flex-wrap: wrap;">
                    ${!isActive ? `<button type="button" onclick="setAp2PlanActiveTile('${tile.id}')" style="padding: 0.28rem 0.55rem; border-radius: 6px; border: 1px solid #f59e0b; background: #fffbeb; color: #92400e; font-size: 0.76rem; font-weight: 700; cursor: pointer;">⭐ Als aktiv</button>` : ''}
                    <button type="button" onclick="toggleAp2PlanTileExpand('${tile.id}')" style="padding: 0.28rem 0.65rem; border-radius: 6px; border: 1px solid #cbd5e1; background: ${isExpanded ? '#0f172a' : '#f8fafc'}; color: ${isExpanded ? '#ffffff' : '#1e293b'}; font-size: 0.78rem; font-weight: 700; cursor: pointer;">
                        ${isExpanded ? '▲ Zuklappen' : '▼ Details & Checkliste'}
                    </button>
                </div>
            </div>

            ${isExpanded ? `
                <div style="border-top: 1.5px dashed #cbd5e1; padding-top: 0.85rem; margin-top: 0.15rem; display: flex; flex-direction: column; gap: 0.85rem;">
                    <div>
                        <div style="font-size: 0.82rem; font-weight: 800; color: #0f172a; margin-bottom: 0.4rem;">✅ Lernziele zum Abhaken:</div>
                        <div style="display: flex; flex-direction: column; gap: 0.35rem;">
                            ${goalsHtml}
                        </div>
                    </div>

                    <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 0.65rem 0.8rem; font-size: 0.83rem; color: #166534; line-height: 1.4;">
                        <strong>🏁 Abnahme-Kriterium:</strong> ${escapeHtmlPlan(tile.criteria)}
                    </div>

                    <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 0.65rem 0.8rem;">
                        <div style="font-size: 0.8rem; font-weight: 800; color: #334155; margin-bottom: 0.35rem;">📚 Konkretes Material aus deinem Ordner:</div>
                        <ul style="margin: 0 0 0 1.15rem; padding: 0; font-size: 0.81rem; color: #475569; line-height: 1.4;">
                            ${materialsHtml}
                        </ul>
                    </div>

                    ${actionsHtml ? `
                        <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
                            ${actionsHtml}
                        </div>
                    ` : ''}

                    <div>
                        <label for="ap2-note-${tile.id}" style="display: block; font-size: 0.78rem; font-weight: 800; color: #334155; margin-bottom: 0.25rem;">📝 Eigene Notiz / Merksatz zu ${tile.code}:</label>
                        <textarea id="ap2-note-${tile.id}" rows="2" oninput="saveAp2PlanNote('${tile.id}', this.value)" placeholder="Hier Fehler, Fragen oder Merksätze notieren (speichert automatisch)..." style="width: 100%; box-sizing: border-box; padding: 0.45rem 0.6rem; border: 1.5px solid #cbd5e1; border-radius: 6px; font-size: 0.83rem; font-family: inherit; resize: vertical;">${noteVal}</textarea>
                    </div>
                </div>
            ` : ''}
        </div>
    `;
}

function renderTilesView(state) {
    const filters = [
        { id: "all", label: "Alle (12)" },
        { id: "pb2", label: "PB 2: Planen" },
        { id: "pb3", label: "PB 3: Algorithmen" },
        { id: "pb4", label: "PB 4: WiSo BW" },
        { id: "project", label: "Projekt & Endspurt" }
    ];

    const filterHtml = filters.map(f => {
        const active = ap2PlanUiState.filter === f.id;
        return `
            <button type="button" onclick="filterAp2PlanTiles('${f.id}')" style="padding: 0.38rem 0.75rem; border-radius: 999px; border: 1.5px solid ${active ? '#4f46e5' : '#cbd5e1'}; background: ${active ? '#4f46e5' : '#ffffff'}; color: ${active ? '#ffffff' : '#334155'}; font-size: 0.82rem; font-weight: 700; cursor: pointer;">
                ${f.label}
            </button>
        `;
    }).join("");

    const visibleTiles = AP2_PERSONAL_TILES.filter(t => matchesTileFilter(t, ap2PlanUiState.filter));
    const cardsHtml = visibleTiles.map(t => renderTileCard(t, state)).join("");

    return `
        <div style="display: flex; gap: 0.45rem; flex-wrap: wrap; margin-bottom: 1rem;">
            ${filterHtml}
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: 1rem; align-items: start;">
            ${cardsHtml}
        </div>
    `;
}

function renderTimelineView() {
    const marker = getCurrentOrNextTimelineIndex();

    const phasesHtml = AP2_TIMELINE_PHASES.map(phase => {
        const rows = AP2_PERSONAL_TIMELINE.map((r, idx) => ({ row: r, idx })).filter(item => item.row.phase === phase.id);

        const rowsHtml = rows.map(({ row, idx }) => {
            const isHighlighted = idx === marker.index;
            let rowBg = "#ffffff";
            let kindBadge = "";
            if (row.kind === "buffer") {
                rowBg = "#fffbeb";
                kindBadge = '<span style="background: #f59e0b; color: white; font-size: 0.7rem; font-weight: 800; padding: 0.1rem 0.4rem; border-radius: 4px; margin-left: 0.35rem;">PUFFER</span>';
            } else if (row.kind === "review" || row.kind === "exam") {
                rowBg = "#ecfdf5";
                kindBadge = row.kind === "review"
                    ? '<span style="background: #059669; color: white; font-size: 0.7rem; font-weight: 800; padding: 0.1rem 0.4rem; border-radius: 4px; margin-left: 0.35rem;">WIEDERHOLUNG & SIM</span>'
                    : '<span style="background: #0f766e; color: white; font-size: 0.7rem; font-weight: 800; padding: 0.1rem 0.4rem; border-radius: 4px; margin-left: 0.35rem;">PRÜFUNG</span>';
            } else if (row.kind === "light") {
                rowBg = "#f8fafc";
                kindBadge = '<span style="background: #64748b; color: white; font-size: 0.7rem; font-weight: 700; padding: 0.1rem 0.4rem; border-radius: 4px; margin-left: 0.35rem;">LEICHT</span>';
            }

            const nowBadge = isHighlighted
                ? `<span style="background: #4f46e5; color: white; font-size: 0.68rem; font-weight: 800; padding: 0.1rem 0.4rem; border-radius: 999px; display: inline-block; margin-top: 0.2rem;">${marker.type === "upcoming" ? "👉 Nächster Start" : "📍 Aktuelle Woche"}</span>`
                : "";

            return `
                <tr style="background: ${rowBg}; border-bottom: 1px solid #e2e8f0; ${isHighlighted ? 'outline: 2px solid #4f46e5; outline-offset: -2px;' : ''}">
                    <td style="padding: 0.65rem 0.7rem; font-weight: 800; color: #1e293b; white-space: nowrap; vertical-align: top;">
                        <div>${escapeHtmlPlan(row.kw)}</div>
                        ${nowBadge}
                    </td>
                    <td style="padding: 0.65rem 0.7rem; font-size: 0.83rem; color: #475569; white-space: nowrap; vertical-align: top;">${escapeHtmlPlan(row.dates)}</td>
                    <td style="padding: 0.65rem 0.7rem; font-size: 0.85rem; color: #0f172a; vertical-align: top;">
                        <div style="font-weight: 700;">
                            ${escapeHtmlPlan(row.focus)} ${kindBadge}
                        </div>
                        <button type="button" onclick="jumpToAp2PlanTile('${row.tileId}')" style="margin-top: 0.25rem; padding: 0.12rem 0.45rem; border-radius: 4px; border: 1px solid #c7d2fe; background: #eef2ff; color: #3730a3; font-size: 0.74rem; font-weight: 700; cursor: pointer;">
                            Kachel ${row.tileId} öffnen →
                        </button>
                    </td>
                    <td style="padding: 0.65rem 0.7rem; font-size: 0.82rem; color: #78350f; vertical-align: top;">${escapeHtmlPlan(row.k11)}</td>
                    <td style="padding: 0.65rem 0.7rem; font-size: 0.83rem; color: #334155; line-height: 1.4; vertical-align: top;">${escapeHtmlPlan(row.goal)}</td>
                </tr>
            `;
        }).join("");

        return `
            <div style="border: 1.5px solid ${phase.border}; border-radius: 10px; overflow: hidden; margin-bottom: 1.25rem; background: #ffffff;">
                <div style="background: ${phase.bg}; padding: 0.75rem 1rem; border-bottom: 1px solid ${phase.border};">
                    <h4 style="margin: 0; font-size: 0.98rem; color: #0f172a; font-weight: 800;">${escapeHtmlPlan(phase.title)}</h4>
                    <p style="margin: 0.15rem 0 0 0; font-size: 0.82rem; color: #475569;">${escapeHtmlPlan(phase.subtitle)}</p>
                </div>
                <div style="overflow-x: auto;">
                    <table style="width: 100%; border-collapse: collapse; text-align: left;">
                        <thead>
                            <tr style="background: #f1f5f9; border-bottom: 1.5px solid #cbd5e1; font-size: 0.75rem; text-transform: uppercase; color: #475569;">
                                <th style="padding: 0.5rem 0.7rem;">KW</th>
                                <th style="padding: 0.5rem 0.7rem;">Zeitraum</th>
                                <th style="padding: 0.5rem 0.7rem;">Aktiver Fokus</th>
                                <th style="padding: 0.5rem 0.7rem;">Projekt (K11)</th>
                                <th style="padding: 0.5rem 0.7rem;">Wochenziel</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${rowsHtml}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }).join("");

    return `
        <div style="background: #eff6ff; border: 1.5px solid #bfdbfe; border-radius: 10px; padding: 0.9rem 1rem; margin-bottom: 1.15rem; font-size: 0.86rem; color: #1e3a8a; line-height: 1.45;">
            <strong>🗓️ Dein Rhythmus ab nächstem Wochenende (Sa 12.12.2026):</strong>
            Du startest entspannt am <strong>Samstag 12.12.</strong> mit K01, gehst locker durch Weihnachten (KW 52–53) und hast insgesamt <strong>4 volle Wochen für Puffer, Wiederholung &amp; Prüfungssimulation</strong> (KW 07 Zwischen-Puffer + KW 15 End-Puffer + KW 16–17 Wiederholung, Probeprüfungen &amp; 2–3 Tage Ruhe-Puffer vor Mai).
        </div>
        ${phasesHtml}
    `;
}

function renderRulesView() {
    return `
        <div style="display: flex; flex-direction: column; gap: 1.15rem;">
            <div style="background: #ffffff; border: 1.5px solid #cbd5e1; border-radius: 10px; padding: 1.1rem;">
                <h4 style="margin: 0 0 0.65rem 0; color: #0f172a; font-size: 1rem;">📊 Gewichtung deiner Gesamt-Abschlussprüfung (AO 2020)</h4>
                <div style="display: flex; height: 34px; border-radius: 8px; overflow: hidden; font-size: 0.78rem; font-weight: 800; color: white; margin-bottom: 0.75rem;">
                    <div style="width: 20%; background: #64748b; display: flex; align-items: center; justify-content: center;">AP1 20%</div>
                    <div style="width: 50%; background: #d97706; display: flex; align-items: center; justify-content: center;">Projektarbeit 50%</div>
                    <div style="width: 10%; background: #4f46e5; display: flex; align-items: center; justify-content: center;">PB2 10%</div>
                    <div style="width: 10%; background: #0891b2; display: flex; align-items: center; justify-content: center;">PB3 10%</div>
                    <div style="width: 10%; background: #db2777; display: flex; align-items: center; justify-content: center;">WiSo 10%</div>
                </div>
                <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 0.8rem 0.95rem; font-size: 0.86rem; color: #166534; line-height: 1.5;">
                    <strong>🛡️ Beruhigung zu AP1:</strong> Für AP1 gibt es <strong>keine eigene Bestehensgrenze</strong>! Du bestehst die gesamte Prüfung, wenn:<br>
                    1. Gesamtergebnis (AP1 + AP2) ≥ <strong>50 Punkte</strong> ist,<br>
                    2. AP2-Gesamtergebnis (80 %-Block) ≥ <strong>50 Punkte</strong> ist,<br>
                    3. in mindestens <strong>3 von 4 AP2-Bereichen</strong> ≥ <strong>50 Punkte</strong> erreicht werden und<br>
                    4. <strong>kein</strong> AP2-Bereich unter <strong>30 Punkte</strong> fällt.
                </div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem;">
                <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 1rem;">
                    <h5 style="margin: 0 0 0.45rem 0; color: #1e293b; font-size: 0.96rem;">⏱️ Fester Wochen-Rhythmus (ca. 5–7 h/Wo)</h5>
                    <ul style="margin: 0 0 0 1.15rem; padding: 0; font-size: 0.84rem; color: #475569; line-height: 1.5;">
                        <li><strong>Werktags (3–4 Abende je 30–45 Min.):</strong> Konzept klären &amp; Spickzettel → 1–2 kleine Übungen → Mini-Check.</li>
                        <li><strong>Wochenende (1–2 Blöcke je 90–120 Min.):</strong> Ohne Hilfe echte BW-Teilaufgabe lösen → prüfen &amp; Ampel setzen.</li>
                        <li><strong>1–2 Tage pro Woche lernfrei:</strong> Bewusste Erholung hält dich bis Mai 2027 fit!</li>
                    </ul>
                </div>

                <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 1rem;">
                    <h5 style="margin: 0 0 0.45rem 0; color: #1e293b; font-size: 0.96rem;">🎯 Die 3 goldenen Regeln</h5>
                    <ul style="margin: 0 0 0 1.15rem; padding: 0; font-size: 0.84rem; color: #475569; line-height: 1.5;">
                        <li><strong>Immer nur 1 Kachel aktiv:</strong> Während K01 läuft, werden K02–K10 ignoriert.</li>
                        <li><strong>30 % Lesen / 70 % Selber-Machen:</strong> Keine 500-Seiten-PDFs durchackern, sondern gezielt Lücken schließen.</li>
                        <li><strong>Fehler-Sammelkonto:</strong> Jeden Fehler als 1-Satz-Merksatz notieren und 3 Tage später kurz wiederholen.</li>
                    </ul>
                </div>
            </div>

            <div style="background: #fffbeb; border: 1.5px solid #fde68a; border-radius: 10px; padding: 1rem;">
                <h5 style="margin: 0 0 0.45rem 0; color: #92400e; font-size: 0.96rem;">🏛️ Baden-Württemberg Besonderheiten (WICHTIG!)</h5>
                <ul style="margin: 0 0 0 1.15rem; padding: 0; font-size: 0.84rem; color: #78350f; line-height: 1.5;">
                    <li><strong>WiSo (FA 033/3) ist OFFEN (kein Multiple Choice!):</strong> Antworten ausformulieren, BGB/BBiG anwenden, Brutto-Netto rechnen, Gleichgewichtspreis zeichnen.</li>
                    <li><strong>PB 2 Planen (FA 234) ist gemischt:</strong> Fast immer UML/OOP + ERM/Normalisierung/SQL + IPv4-VLSM/IPv6 + kaufmännische Kalkulation / NWA / Deckungsbeitrag.</li>
                    <li><strong>PB 3 Algorithmen (FA 234) enthält regelmäßig:</strong> HTML5/CSS3/Responsive, Struktogramme (DIN 66261) + Python-Code + Whitebox-Trace sowie BAB oder IoT/Security.</li>
                </ul>
            </div>
        </div>
    `;
}

function renderAp2PersonalPlan() {
    const root = document.getElementById("ap2-personal-plan-root");
    if (!root) return;

    const state = loadAp2PlanState();
    const stats = getAp2PlanStats(state);
    const activeTile = AP2_PERSONAL_TILES.find(t => t.id === state.activeTile) || AP2_PERSONAL_TILES[0];
    const activeProg = getTileProgress(activeTile, state);

    const viewTabs = [
        { id: "tiles", label: "🧩 Kacheln (K01–K12)" },
        { id: "timeline", label: "📅 Wochen-Fahrplan (ab Sa 12.12.)" },
        { id: "rules", label: "ℹ️ Regeln & Bestehen (AO 2020)" }
    ];

    const viewButtonsHtml = viewTabs.map(v => {
        const active = ap2PlanUiState.view === v.id;
        return `
            <button type="button" onclick="switchAp2PlanView('${v.id}')" style="padding: 0.55rem 0.95rem; border-radius: 8px; border: 1.5px solid ${active ? '#312e81' : '#cbd5e1'}; background: ${active ? '#312e81' : '#ffffff'}; color: ${active ? '#ffffff' : '#334155'}; font-size: 0.86rem; font-weight: 800; cursor: pointer;">
                ${v.label}
            </button>
        `;
    }).join("");

    let bodyHtml = "";
    if (ap2PlanUiState.view === "timeline") {
        bodyHtml = renderTimelineView();
    } else if (ap2PlanUiState.view === "rules") {
        bodyHtml = renderRulesView();
    } else {
        bodyHtml = renderTilesView(state);
    }

    root.innerHTML = `
        <div style="background: linear-gradient(135deg, #eef2ff 0%, #f5f3ff 60%, #ecfdf5 100%); border: 1.5px solid #c7d2fe; border-radius: 12px; padding: 1.25rem; margin-bottom: 1.15rem;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem;">
                <div style="flex: 1; min-width: 280px;">
                    <div style="display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.45rem;">
                        <span style="background: #4338ca; color: white; font-size: 0.74rem; font-weight: 800; padding: 0.18rem 0.55rem; border-radius: 6px;">📅 Start: Sa 12.12.2026</span>
                        <span style="background: #0f766e; color: white; font-size: 0.74rem; font-weight: 800; padding: 0.18rem 0.55rem; border-radius: 6px;">🏁 Ziel: AP2 ab Mai 2027</span>
                        <span style="background: #2563eb; color: white; font-size: 0.74rem; font-weight: 800; padding: 0.18rem 0.55rem; border-radius: 6px;">🐍 Python</span>
                        <span style="background: #d97706; color: white; font-size: 0.74rem; font-weight: 800; padding: 0.18rem 0.55rem; border-radius: 6px;">🛡️ 4 Wo. Puffer &amp; Wiederholung</span>
                    </div>
                    <h3 style="margin: 0 0 0.25rem 0; font-size: 1.28rem; color: #1e1b4b; font-weight: 800;">Mein persönlicher AP2-Lernplan (FIAE • BaWü)</h3>
                    <p style="margin: 0; font-size: 0.88rem; color: #3730a3; line-height: 1.45;">
                        Übersichtliches Kachel-Board statt schwer lesbarem Text: Kachel auswählen, Lernziele abhaken und Ampel setzen.
                    </p>
                </div>
                <div style="background: #ffffff; border: 1.5px solid #c7d2fe; border-radius: 10px; padding: 0.75rem 1rem; min-width: 220px;">
                    <div style="display: flex; justify-content: space-between; font-size: 0.8rem; font-weight: 800; color: #312e81; margin-bottom: 0.3rem;">
                        <span>Gesamt-Fortschritt</span>
                        <span>${stats.doneGoals} / ${stats.totalGoals} (${stats.pct}%)</span>
                    </div>
                    <div style="height: 9px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin-bottom: 0.45rem;">
                        <div style="height: 100%; width: ${stats.pct}%; background: linear-gradient(90deg, #4f46e5, #10b981);"></div>
                    </div>
                    <div style="font-size: 0.76rem; font-weight: 700; color: #475569; display: flex; gap: 0.55rem; justify-content: space-between;">
                        <span>🟢 ${stats.statusCounts.green}</span>
                        <span>🟡 ${stats.statusCounts.yellow}</span>
                        <span>🔴 ${stats.statusCounts.red}</span>
                        <span>⬜ ${stats.statusCounts.open}</span>
                    </div>
                </div>
            </div>
        </div>

        <div style="background: #fffbeb; border: 1.5px solid #f59e0b; border-radius: 10px; padding: 0.8rem 1rem; margin-bottom: 1.15rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem;">
            <div>
                <div style="font-size: 0.74rem; font-weight: 800; color: #b45309; text-transform: uppercase;">⭐ Jetzt dran (1-Kachel-Regel)</div>
                <div style="font-size: 0.96rem; font-weight: 800; color: #78350f;">${activeTile.code}: ${escapeHtmlPlan(activeTile.title)}</div>
                <div style="font-size: 0.8rem; color: #92400e;">${escapeHtmlPlan(activeTile.weeks)} • Lernziele erledigt: ${activeProg.done}/${activeProg.total}</div>
            </div>
            <button type="button" onclick="jumpToAp2PlanTile('${activeTile.id}')" style="padding: 0.45rem 0.85rem; border-radius: 8px; border: none; background: #d97706; color: white; font-size: 0.83rem; font-weight: 800; cursor: pointer;">
                Kachel öffnen ↓
            </button>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 1rem;">
            <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                ${viewButtonsHtml}
            </div>
            <div style="display: flex; gap: 0.4rem; flex-wrap: wrap;">
                <button type="button" onclick="printAp2PersonalPlan()" style="padding: 0.42rem 0.75rem; border-radius: 7px; border: 1px solid #cbd5e1; background: #f8fafc; color: #334155; font-size: 0.8rem; font-weight: 700; cursor: pointer;">
                    🖨️ Drucken / PDF
                </button>
                <button type="button" onclick="resetAp2PersonalPlan()" style="padding: 0.42rem 0.75rem; border-radius: 7px; border: 1px solid #fecaca; background: #fef2f2; color: #b91c1c; font-size: 0.8rem; font-weight: 700; cursor: pointer;">
                    ↺ Zurücksetzen
                </button>
            </div>
        </div>

        ${bodyHtml}
    `;

    updateAp2PlanSidebarCard();
}

function switchAp2PlanView(view) {
    if (view !== "tiles" && view !== "timeline" && view !== "rules") view = "tiles";
    ap2PlanUiState.view = view;
    renderAp2PersonalPlan();
}

function filterAp2PlanTiles(filter) {
    ap2PlanUiState.filter = filter || "all";
    renderAp2PersonalPlan();
}

function toggleAp2PlanTileExpand(tileId) {
    ap2PlanUiState.expandedTile = (ap2PlanUiState.expandedTile === tileId) ? null : tileId;
    renderAp2PersonalPlan();
}

function toggleAp2PlanGoal(tileId, goalIndex) {
    const state = loadAp2PlanState();
    const key = `${tileId}_${goalIndex}`;
    state.checkedGoals[key] = !state.checkedGoals[key];
    saveAp2PlanState(state);
    renderAp2PersonalPlan();
}

function setAp2PlanStatus(tileId, newStatus) {
    if (!AP2_STATUS_META[newStatus]) return;
    const state = loadAp2PlanState();
    state.status[tileId] = newStatus;
    saveAp2PlanState(state);
    renderAp2PersonalPlan();
}

function setAp2PlanActiveTile(tileId) {
    if (!AP2_PERSONAL_TILES.some(t => t.id === tileId)) return;
    const state = loadAp2PlanState();
    state.activeTile = tileId;
    ap2PlanUiState.expandedTile = tileId;
    saveAp2PlanState(state);
    renderAp2PersonalPlan();
}

function saveAp2PlanNote(tileId, value) {
    const state = loadAp2PlanState();
    state.notes[tileId] = String(value || "");
    saveAp2PlanState(state);
}

function jumpToAp2PlanTile(tileId) {
    ap2PlanUiState.view = "tiles";
    ap2PlanUiState.filter = "all";
    ap2PlanUiState.expandedTile = tileId;
    renderAp2PersonalPlan();
    const card = document.getElementById("ap2-plan-card-" + tileId);
    if (card && typeof card.scrollIntoView === "function") {
        card.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

function launchAp2PlanAction(type, target) {
    if (type === "tab") {
        if (typeof switchAp2Tab === "function") switchAp2Tab(target);
        return;
    }
    if (type === "url") {
        window.open(target, "_blank", "noopener");
        return;
    }
    if (type === "exam") {
        if (typeof closeAp2BridgeModal === "function") closeAp2BridgeModal();
        if (typeof startExamMode === "function") startExamMode(false, target);
        return;
    }
    if (type === "theme") {
        if (typeof closeAp2BridgeModal === "function") closeAp2BridgeModal();
        if (typeof switchPortalMode === "function" && typeof currentPortalMode !== "undefined" && currentPortalMode !== "ap2") {
            switchPortalMode("ap2");
        }
        const ap2Container = document.getElementById("ap2-filters-container");
        if (ap2Container) {
            ap2Container.querySelectorAll(".filter-btn").forEach(btn => {
                btn.classList.toggle("active", btn.dataset.theme === target);
            });
        }
        if (typeof filterQuestions === "function") {
            filterQuestions(target);
        }
    }
}

function printAp2PersonalPlan() {
    const state = loadAp2PlanState();
    const rowsHtml = AP2_PERSONAL_TIMELINE.map(r => `
        <tr>
            <td><strong>${escapeHtmlPlan(r.kw)}</strong></td>
            <td>${escapeHtmlPlan(r.dates)}</td>
            <td>${escapeHtmlPlan(r.focus)}</td>
            <td>${escapeHtmlPlan(r.k11)}</td>
            <td>${escapeHtmlPlan(r.goal)}</td>
        </tr>
    `).join("");

    const tilesHtml = AP2_PERSONAL_TILES.map(t => {
        const st = AP2_STATUS_META[state.status[t.id] || "open"];
        const goals = t.goals.map((g, i) => `<li>${state.checkedGoals[`${t.id}_${i}`] ? "☑" : "☐"} ${escapeHtmlPlan(g)}</li>`).join("");
        const note = state.notes[t.id] ? `<p><em>Notiz:</em> ${escapeHtmlPlan(state.notes[t.id])}</p>` : "";
        return `
            <div style="border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; margin-bottom: 10px; break-inside: avoid;">
                <h3 style="margin: 0 0 4px 0;">${st.icon} ${escapeHtmlPlan(t.code)}: ${escapeHtmlPlan(t.title)} (${escapeHtmlPlan(t.weeks)})</h3>
                <ul style="margin: 4px 0 6px 18px; padding: 0;">${goals}</ul>
                <p style="margin: 0;"><strong>Abnahme:</strong> ${escapeHtmlPlan(t.criteria)}</p>
                ${note}
            </div>
        `;
    }).join("");

    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>AP2-Lernplan (FIAE BaWü)</title>
        <style>body{font-family:Arial,sans-serif;color:#0f172a;padding:20px;font-size:12px}table{width:100%;border-collapse:collapse;margin-bottom:16px}th,td{border:1px solid #cbd5e1;padding:6px;text-align:left}th{background:#f1f5f9}</style>
        </head><body>
        <h1>AP2-Lernplan (FIAE • Baden-Württemberg • Python)</h1>
        <p>Start: Sa 12.12.2026 | Prüfungen: ab Mai 2027 | Inkl. KW 07 &amp; KW 15 Puffer + KW 16–17 Wiederholung &amp; Simulation</p>
        <h2>Wochen-Fahrplan</h2>
        <table><thead><tr><th>KW</th><th>Zeitraum</th><th>Fokus</th><th>Projekt (K11)</th><th>Wochenziel</th></tr></thead><tbody>${rowsHtml}</tbody></table>
        <h2>Lern-Kacheln (K01–K12)</h2>
        ${tilesHtml}
        </body></html>`);
    win.document.close();
    win.focus();
    win.print();
}

function resetAp2PersonalPlan() {
    if (typeof confirm === "function" && !confirm("Möchtest du deinen gesamten Lernplan-Fortschritt (Häkchen, Ampeln & Notizen) wirklich zurücksetzen?")) {
        return;
    }
    const fresh = getDefaultAp2PlanState();
    saveAp2PlanState(fresh);
    ap2PlanUiState.expandedTile = "K01";
    renderAp2PersonalPlan();
}

if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", function () {
        updateAp2PlanSidebarCard();
    });
}

window.AP2_PERSONAL_TILES = AP2_PERSONAL_TILES;
window.AP2_PERSONAL_TIMELINE = AP2_PERSONAL_TIMELINE;
window.renderAp2PersonalPlan = renderAp2PersonalPlan;
window.updateAp2PlanSidebarCard = updateAp2PlanSidebarCard;
window.switchAp2PlanView = switchAp2PlanView;
window.filterAp2PlanTiles = filterAp2PlanTiles;
window.toggleAp2PlanTileExpand = toggleAp2PlanTileExpand;
window.toggleAp2PlanGoal = toggleAp2PlanGoal;
window.setAp2PlanStatus = setAp2PlanStatus;
window.setAp2PlanActiveTile = setAp2PlanActiveTile;
window.saveAp2PlanNote = saveAp2PlanNote;
window.jumpToAp2PlanTile = jumpToAp2PlanTile;
window.launchAp2PlanAction = launchAp2PlanAction;
window.printAp2PersonalPlan = printAp2PersonalPlan;
window.resetAp2PersonalPlan = resetAp2PersonalPlan;
