/**
 * ÜBERSICHTLICHER AP2-LERNPLAN NACH THEMEN (FIAE – Baden-Württemberg / IHK Stuttgart)
 * Start: Sa 26.12.2026 (Neustart nach Krankheit) | Ziel: Schriftliche AP2 ab Mai 2027 | Sprache: Python
 * Klare 1-spaltige Themen-Liste + 12 echte BaWü-AP2-Übungsaufgaben für die 7 Themenbereiche
 */

const AP2_SIMPLE_PLAN_STORAGE_KEY = "ap2_simple_plan_v3";

const AP2_SIMPLE_PLAN_STEPS = [
    {
        id: "step_1",
        badge: "Thema 1",
        dates: "Sa 26.12. – 10.01. (Start-WE + KW 53 sanft + KW 01)",
        title: "1. Algorithmen, Code (Python) & Trace",
        keywords: "Struktogramme (DIN 66261), Whitebox-Schreibtischtest, Schleifen, 2D-Arrays, Python CSV-Parsing",
        theme: "ap2-algo",
        examId: "exam_ap2_2",
        examLabel: "PB 3 Algorithmen-Sim",
        kind: "topic"
    },
    {
        id: "step_2",
        badge: "Thema 2",
        dates: "11.01. – 24.01. (KW 02–03)",
        title: "2. Datenbanken, ERM & SQL",
        keywords: "Anomalien, 1.–3. Normalform, ERM → Relationenmodell (PK/FK), DDL, INSERT/UPDATE, JOIN & GROUP BY/HAVING",
        theme: "ap2-db-sql",
        examId: "exam_ap2_1",
        examLabel: "PB 2 Software-Sim",
        kind: "topic"
    },
    {
        id: "step_3",
        badge: "Thema 3",
        dates: "25.01. – 07.02. (KW 04–05)",
        title: "3. UML, OOP & Design Patterns",
        keywords: "Klassendiagramme, Komposition/Aggregation, Vererbung & Polymorphie in Python, Observer, Singleton, SOLID",
        theme: "ap2-uml-oop",
        examId: "exam_ap2_5",
        examLabel: "BaWü W24/25 Sim",
        kind: "topic"
    },
    {
        id: "step_4",
        badge: "Thema 4",
        dates: "08.02. – 21.02. (KW 06–07)",
        title: "4. Web (HTML/CSS), REST & Testing",
        keywords: "HTML5-Formulare, CSS Positionierung & @media, fetch()/setInterval, XML/JSON, REST-Statuscodes, Black-/Whitebox-Tests",
        theme: "ap2-web-api-test",
        examId: "exam_ap2_4",
        examLabel: "BaWü S24 Sim",
        kind: "topic"
    },
    {
        id: "step_buffer1",
        badge: "Puffer 1",
        dates: "22.02. – 28.02. (KW 08)",
        title: "🟡 Pufferwoche 1 – Lücken schließen & Projektantrag",
        keywords: "Rückstände aus Thema 1–4 entspannt aufholen, erste Kurz-Wiederholung + K11.1 Projektantrag vorschreiben",
        theme: null,
        examId: null,
        examLabel: null,
        kind: "buffer"
    },
    {
        id: "step_5",
        badge: "Thema 5",
        dates: "01.03. – 21.03. (KW 09–11)",
        title: "5. Netzwerk: VLSM, IPv6 & Security",
        keywords: "IPv4-VLSM absteigend berechnen, IPv6-Typen/Kurzform, DHCP (DORA), VLAN, DMZ, VPN, WPA2/3, 3-2-1-Backup, IoT",
        theme: "ap2-net-sec",
        examId: "exam_24",
        examLabel: "BaWü SolarTech VLSM",
        kind: "topic"
    },
    {
        id: "step_6",
        badge: "Thema 6",
        dates: "22.03. – 28.03. (KW 12)",
        title: "6. BWL, Kalkulation, BAB & PM",
        keywords: "Angebotsvergleich, Nutzwertanalyse (NWA), Deckungsbeitrag & Break-Even, BAB-Zuschlagssätze & Selbstkosten, Netzplan",
        theme: "ap2-bwl-pm",
        examId: "exam_24",
        examLabel: "BaWü SolarTech BWL",
        kind: "topic"
    },
    {
        id: "step_7",
        badge: "Thema 7",
        dates: "29.03. – 11.04. (KW 13–14)",
        title: "7. WiSo Baden-Württemberg (PB 4 – offen!)",
        keywords: "BBiG, KSchG (§ 4 3-Wochen-Frist), Betriebsrat (§ 87/102), Brutto-Netto (8 % KiSt BW), BGB-Mängel & Gleichgewichtspreis",
        theme: "pb4-wiso",
        examId: "exam_ap2_3",
        examLabel: "PB 4 WiSo-Sim",
        kind: "topic"
    },
    {
        id: "step_endspurt",
        badge: "Endspurt",
        dates: "12.04. – 02.05. (KW 15–17 = 3 volle Wochen!)",
        title: "🛡️ End-Puffer, Wiederholung & Prüfungssimulation",
        keywords: "KW 15 Puffer für Restlücken • KW 16–17 Echtzeit-Simulationen (Planen/Algo/WiSo) + 2–3 Tage Ruhe-Puffer vor 03.05.",
        theme: "ap2-all",
        examId: null,
        examLabel: null,
        tabId: "files",
        kind: "review"
    }
];

const AP2_BAWUE_EXTRA_QUESTIONS = [
    {
        id: "ap2_bw_1",
        examLevel: "ap2",
        theme: "pb3-fiae-algo",
        ap2Topic: "ap2-algo",
        topic: "PB 3 • Python CSV-Prüfung (BaWü Standard)",
        type: "open-text",
        question: "🐍 **BaWü AP2 Praxis (Python): CSV-Daten prüfen**\nEine CSV-Datei `bestpos.csv` liegt als Liste von Zeilenstrings vor (Trennzeichen `;`). Aufbau jeder Zeile: `posNr;artikelNr;menge;einzelpreis`.\n\n**Aufgabe:** Schreiben Sie eine Python-Funktion `pruefe_fehlenden_preis(zeilen)`, die überprüft, ob mindestens eine Zeile einen fehlenden Preis (`\"\"`, `\"NULL\"` oder nur Leerzeichen) enthält. Die Funktion soll `True` zurückgeben, sobald ein Preis fehlt, andernfalls `False`.",
        solution: "```python\ndef pruefe_fehlenden_preis(zeilen):\n    for zeile in zeilen:\n        felder = zeile.strip().split(\";\")\n        if len(felder) < 4:\n            return True\n        preis = felder[3].strip()\n        if preis == \"\" or preis.upper() == \"NULL\":\n            return True\n    return False\n```",
        explanation: "Typische BaWü-Aufgabe: CSV-Zeilen sauber per `.split(';')` trennen, Ränder mit `.strip()` bereinigen und sowohl leere Strings als auch `'NULL'` abfangen."
    },
    {
        id: "ap2_bw_2",
        examLevel: "ap2",
        theme: "pb3-fiae-algo",
        ap2Topic: "ap2-algo",
        topic: "PB 3 • Struktogramm DIN 66261 (BaWü Standard)",
        type: "open-text",
        question: "📐 **BaWü AP2 (PB 3): Struktogramm & Schleifenlogik (DIN 66261)**\nEin Sensor liefert fortlaufend Messwerte bis der Wert `-999` (Ende-Marker) gelesen wird. Alle gültigen Werte `>= 0` sollen summiert und ihr Durchschnitt am Ende ausgegeben werden. Ungültige negative Werte (außer `-999`) werden ignoriert.\n\n**Aufgabe:** Formulieren Sie den Ablauf als sauberen Python-Code oder strukturierten Pseudocode (Initialisierung, kopfgesteuerte Schleife, Verzweigung, Division-durch-Null-Schutz).",
        solution: "```python\nsumme = 0\nanzahl = 0\nwert = lese_wert()\nwhile wert != -999:\n    if wert >= 0:\n        summe += wert\n        anzahl += 1\n    wert = lese_wert()\nif anzahl > 0:\n    print(\"Durchschnitt:\", summe / anzahl)\nelse:\n    print(\"Keine gültigen Messwerte\")\n```",
        explanation: "Bei kopfgesteuerten Struktogrammen (Vorprüfung) wird der erste Wert vor der Schleife eingelesen und der nächste am Ende des Schleifenrumpfs – und vor einer Division immer `anzahl > 0` prüfen!"
    },
    {
        id: "ap2_bw_3",
        examLevel: "ap2",
        theme: "pb3-fiae-algo",
        ap2Topic: "ap2-web-api-test",
        topic: "PB 3 • HTML5-Formular (BaWü Web-Aufgabe)",
        type: "open-text",
        question: "🌐 **BaWü AP2 (PB 3): HTML5-Anmeldeformular schreiben**\nErstellen Sie ein HTML5-Formular (Versand per `mailto:anmeldung@firma.de`), das folgende Felder enthält:\n1. Textfeld `vorname` (Pflichtfeld)\n2. Radiobuttons `tarif` (`Basis` vorausgewählt, `Premium`)\n3. Dropdown `kurs` mit den Optionen `Python` und `SQL`\n4. Absende-Button `Anmelden`.",
        solution: "```html\n<form action=\"mailto:anmeldung@firma.de\" method=\"post\">\n  <label for=\"vn\">Vorname:</label>\n  <input type=\"text\" id=\"vn\" name=\"vorname\" required><br>\n  <input type=\"radio\" name=\"tarif\" value=\"basis\" checked> Basis\n  <input type=\"radio\" name=\"tarif\" value=\"premium\"> Premium<br>\n  <select name=\"kurs\">\n    <option value=\"python\">Python</option>\n    <option value=\"sql\">SQL</option>\n  </select><br>\n  <input type=\"submit\" value=\"Anmelden\">\n</form>\n```",
        explanation: "HTML5-Formulare kommen in Baden-Württemberg regelmäßig in PB 3 vor. Wichtig: gleiches `name`-Attribut bei Radio-Buttons, `checked` für Vorauswahl, `<select>`/`<option>` und `<input type=\"submit\">`."
    },
    {
        id: "ap2_bw_4",
        examLevel: "ap2",
        theme: "pb3-fiae-algo",
        ap2Topic: "ap2-web-api-test",
        topic: "PB 3 • CSS3 Responsive & fetch() (BaWü Web-Aufgabe)",
        type: "open-text",
        question: "🎨 **BaWü AP2 (PB 3): CSS3 Positionierung, @media & fetch()**\n1. Wie positionieren Sie ein Firmenlogo `#logo` fest mit `30px` Abstand von oben und rechts?\n2. Schreiben Sie eine CSS-Media-Query, die `.card-grid` ab `600px` Bildschirmbreite zweispaltig (`display: grid; grid-template-columns: 1fr 1fr;`) anordnet.\n3. Warum ist `fetch()` + `setInterval()` für Messdaten auf einer SmartHome-Seite besser als `<meta http-equiv=\"refresh\">`?",
        solution: "1. `#logo { position: fixed; top: 30px; right: 30px; }` (oder `position: absolute;`)\n2. ```css\n@media (min-width: 600px) {\n  .card-grid {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n  }\n}\n```\n3. `fetch()` lädt nur die benötigten JSON-Nutzdaten im Hintergrund (weniger Traffic, kein Flackern/Neuladen der kompletten Seite, Scroll- und Eingabestatus bleiben erhalten).",
        explanation: "Kombination aus BaWü Sommer 2023 PB 3 (SmartHome): CSS-Positionierung (`top`/`right`), `@media (min-width: ...)` und asynchrones Nachladen per `fetch()`."
    },
    {
        id: "ap2_bw_5",
        examLevel: "ap2",
        theme: "pb2-fiae-software",
        ap2Topic: "ap2-web-api-test",
        topic: "PB 2 • XML-Wohlgeformtheit vs. JSON (BaWü)",
        type: "open-text",
        question: "📄 **BaWü AP2 (PB 2): XML-Wohlgeformtheit & JSON-Vergleich**\nGegeben ist folgender Ausschnitt:\n```xml\n<Anlage id=42>\n  <Sensor><Typ>Temp</Typ>\n</Anlage>\n<Status>OK</Status>\n```\n1. Nennen Sie **3 Fehler** gegen die XML-Wohlgeformtheit.\n2. Worin besteht der Unterschied zwischen **wohlgeformt** und **valide**?\n3. Warum wird für Web-/Mobile-APIs häufig **JSON** statt XML gewählt?",
        solution: "1. Fehler: (a) Attributwert `42` nicht in Anführungszeichen (`id=\"42\"`), (b) `<Sensor>` wird nicht geschlossen (`</Sensor>` fehlt), (c) zwei Wurzelelemente (`<Anlage>` und `<Status>` statt genau einem Wurzelelement).\n2. **Wohlgeformt:** hält allgemeine XML-Syntaxregeln ein. **Valide:** entspricht zusätzlich einem definierten Schema (DTD oder XSD).\n3. JSON ist kompakter (weniger Overhead als XML-Tags), schneller zu parsen und lässt sich direkt in JavaScript/Python-Objekte (Dictionaries/Listen) abbilden.",
        explanation: "Standard-Einstiegsaufgabe aus BW W2022/23 (SolarTech 1.1.1/1.1.2): genau 1 Wurzelelement, Schließtags, korrekte Verschachtelung und Attribut-Anführungszeichen prüfen."
    },
    {
        id: "ap2_bw_6",
        examLevel: "ap2",
        theme: "pb2-fiae-software",
        ap2Topic: "ap2-net-sec",
        topic: "PB 2 • IPv4-VLSM-Subnetting (BaWü Klassiker)",
        type: "open-text",
        question: "🌐 **BaWü AP2 (PB 2): IPv4-VLSM-Subnetzplanung**\nDas Netz `192.168.10.0/24` soll per VLSM ohne Adressverschwendung aufgeteilt werden für:\n- Büro-WLAN: **50 Endgeräte** (+ 1 Router-Gateway)\n- Produktion: **25 Endgeräte** (+ 1 Router-Gateway)\n- Server-VLAN: **10 Server** (+ 1 Router-Gateway)\n- Transfernetz zum VPN-Router: **2 Router-Ports**\n\n**Aufgabe:** Bestimmen Sie für jedes Subnetz Netz-ID, CIDR-Präfix, erstes/letztes nutzbares Host-Byte und Broadcast (Reihenfolge beachten!).",
        solution: "Immer **absteigend** nach Bedarf sortieren (Router-Port mitzählen!):\n1. **Büro-WLAN (51 IPs → Block 64 = `/26`):** Netz `192.168.10.0/26`, Hosts `.1 – .62`, Broadcast `.63`\n2. **Produktion (26 IPs → Block 32 = `/27`):** Netz `192.168.10.64/27`, Hosts `.65 – .94`, Broadcast `.95`\n3. **Server-VLAN (11 IPs → Block 16 = `/28`):** Netz `192.168.10.96/28`, Hosts `.97 – .110`, Broadcast `.111`\n4. **Transfernetz (2 IPs → Block 4 = `/30`):** Netz `192.168.10.112/30`, Hosts `.113 – .114`, Broadcast `.115`",
        explanation: "Wichtigster Merksatz für BaWü-VLSM: Netze immer nach Hostanzahl **absteigend** vergeben, Gateway-IP nicht vergessen (`2^n - 2 >= benötigte IPs`), und die nächste Netz-ID ist immer Broadcast + 1."
    },
    {
        id: "ap2_bw_7",
        examLevel: "ap2",
        theme: "pb2-fiae-software",
        ap2Topic: "ap2-net-sec",
        topic: "PB 2 • IPv6-Adressierung & Kurzform (BaWü)",
        type: "open-text",
        question: "🔢 **BaWü AP2 (PB 2): IPv6-Typen & Kurzschreibweise**\n1. Um welche IPv6-Adresstypen handelt es sich bei: `2001:0db8:00ea:2300::1`, `fe80::1` und `::1/128`?\n2. Kürzen Sie `2001:0db8:0000:0000:00ab:0000:0000:1001` normgerecht.\n3. Bilden Sie für den Admin-PC mit Interface-ID `AB.1001` die vollständige IPv6-Adresse im Subnetz `2001:0db8:00ea:2300::/64`.",
        solution: "1. `2001:...` = **Global Unicast** (öffentlich routbar), `fe80::1` = **Link-Local** (nur im lokalen Subnetz), `::1/128` = **Loopback** (wie 127.0.0.1).\n2. `2001:db8::ab:0:0:1001` (oder `2001:db8:0:0:ab::1001` – `::` darf **nur einmal** verwendet werden, führende Nullen je Block entfallen).\n3. `2001:db8:ea:2300::ab:1001/64`",
        explanation: "Prüfungsregel IPv6: Führende Nullen je 16-Bit-Hexblock weglassen (`00ea` → `ea`), zusammenhängende Nullblöcke maximal **einmal** durch `::` ersetzen."
    },
    {
        id: "ap2_bw_8",
        examLevel: "ap2",
        theme: "pb2-fiae-software",
        ap2Topic: "ap2-net-sec",
        topic: "PB 2 • DHCP (DORA), VLAN, DMZ & VPN (BaWü)",
        type: "open-text",
        question: "🛡️ **BaWü AP2 (PB 2): DHCP, DMZ & VPN-Architektur**\n1. Beschreiben Sie den 4-Schritt-Ablauf von DHCP (**DORA**) inklusive Broadcast/Unicast.\n2. Wie erhält ein Netzwerkdrucker per DHCP trotzdem immer dieselbe IP-Adresse?\n3. Wozu dient eine **DMZ** (Demilitarisierte Zone) und worin unterscheidet sich ein **Site-to-Site-VPN** vom **Remote-Access-VPN**?",
        solution: "1. **D**iscover (Client sucht Server per Broadcast), **O**ffer (Server bietet IP an), **R**equest (Client wählt/beantragt IP), **A**cknowledge (Server bestätigt Lease + Optionen wie Maske, Gateway, DNS).\n2. Über eine **DHCP-Reservierung** (statische Zuordnung IP ↔ **MAC-Adresse** des Druckers).\n3. Eine DMZ trennt öffentlich erreichbare Dienste (z. B. Webserver) per Firewalls vom geschützten internen LAN. **Site-to-Site** verbindet zwei feste Standorte/Router dauerhaft miteinander; **Remote-Access (End-to-Site)** verbindet einzelne Außendienst-Clients mit dem Firmennetz.",
        explanation: "Diese Begriffspaare gehören fast in jede BW-Netzwerkaufgabe (z. B. W2022/23 IT 2 und W2023/24 Aufg. 3)."
    },
    {
        id: "ap2_bw_9",
        examLevel: "ap2",
        theme: "pb3-fiae-algo",
        ap2Topic: "ap2-net-sec",
        topic: "PB 3 • WLAN-Sicherheit & 3-2-1-Backup (BaWü)",
        type: "open-text",
        question: "🔐 **BaWü AP2 (PB 3): WLAN-Sicherheit & Backup-Konzept**\n1. Warum sollte im Unternehmen statt **WPA2-PSK** besser **WPA2/WPA3-Enterprise (802.1X / RADIUS)** eingesetzt werden?\n2. Erklären Sie die **3-2-1-Backup-Regel** und grenzen Sie **inkrementelles** vom **differenziellen** Backup ab (Wiederherstellungsaufwand!).",
        solution: "1. Bei **PSK** teilen sich alle ein einziges Passwort (Personalwechsel = Passworttausch nötig, kein individueller Widerruf). **Enterprise (802.1X + RADIUS)** authentifiziert jeden Benutzer/Gerät individuell per Zertifikat oder AD-Account und nutzt getrennte Sitzungsschlüssel.\n2. **3-2-1-Regel:** **3** Kopien der Daten, auf **2** unterschiedlichen Medien/Speichern, davon **1** Kopie außer Haus (Offsite/Cloud/Air-Gap).\n**Inkrementell:** sichert nur Änderungen seit dem *letzten* Backup (schnelle Sicherung, aber für Restore: letztes Vollbackup + **alle** inkrementellen Sätze nötig).\n**Differenziell:** sichert alle Änderungen seit dem *letzten Vollbackup* (für Restore: nur Vollbackup + **letztes** differenzielles Backup nötig).",
        explanation: "Klassische Security- & Verfügbarkeitsfrage für FIAE in AP1/AP2."
    },
    {
        id: "ap2_bw_10",
        examLevel: "ap2",
        theme: "pb3-fiae-algo",
        ap2Topic: "ap2-bwl-pm",
        topic: "PB 3 • BAB, Gemeinkostenzuschläge & Selbstkosten (BaWü)",
        type: "open-text",
        question: "📊 **BaWü AP2 (PB 3): BAB & Zuschlagskalkulation**\nGegeben sind aus dem Betriebsabrechnungsbogen (BAB):\n- Fertigungsmaterial (FM): `40.000 €` | Materialgemeinkosten (MGK): `6.000 €`\n- Fertigungslöhne (FL): `50.000 €` | Fertigungsgemeinkosten (FGK): `60.000 €`\n- Verwaltungsgemeinkosten (VwGK): `15.600 €` | Vertriebsgemeinkosten (VtGK): `7.800 €`\n\n**Aufgabe:** Berechnen Sie die vier Zuschlagssätze (MGK-, FGK-, VwGK- und VtGK-Satz) und die **Selbstkosten** eines Einzelauftrags mit `2.000 €` FM und `1.000 €` FL.",
        solution: "1. **Zuschlagssätze:**\n- MGK-Satz = `6.000 / 40.000 = 15 %`\n- FGK-Satz = `60.000 / 50.000 = 120 %`\n- Herstellkosten (HK) gesamt = `40.000 + 6.000 + 50.000 + 60.000 = 156.000 €`\n- VwGK-Satz = `15.600 / 156.000 = 10 %` | VtGK-Satz = `7.800 / 156.000 = 5 %`\n2. **Auftragskalkulation:**\n- FM `2.000 €` + MGK (15 % = `300 €`) = `2.300 €`\n- FL `1.000 €` + FGK (120 % = `1.200 €`) = `2.200 €`\n- **Herstellkosten Auftrag** = `4.500 €`\n- + VwGK (10 % = `450 €`) + VtGK (5 % = `225 €`) = **Selbstkosten `5.175,00 €`**",
        explanation: "Achtung in BW-Prüfungen (z. B. W2023/24 PB 3 Aufg. 3): VwGK und VtGK beziehen sich immer auf die **Herstellkosten** (`FM + MGK + FL + FGK`), nicht auf Löhne oder Material allein!"
    },
    {
        id: "ap2_bw_11",
        examLevel: "ap2",
        theme: "pb2-fiae-software",
        ap2Topic: "ap2-bwl-pm",
        topic: "PB 2 • Vorwärts-Bezugskalkulation (BaWü)",
        type: "open-text",
        question: "🧮 **BaWü AP2 (PB 2): Angebotsvergleich / Bezugskalkulation**\nFür 20 Access Points liegen zwei Angebote vor:\n- **Lieferant A:** Listenpreis `180,00 €` netto/Stück, `10 %` Mengenrabatt (ab 15 Stück), `2 %` Skonto, Versandkosten pauschal `45,00 €`.\n- **Lieferant B:** Listenpreis `172,00 €` netto/Stück, `5 %` Rabatt, kein Skonto, Lieferung „frei Haus“.\n\n**Aufgabe:** Berechnen Sie den gesamten **Einstandspreis** (Bezugspreis) für beide Angebote und geben Sie an, welches Angebot günstiger ist.",
        solution: "**Lieferant A:**\n- Listenpreis (20 × 180 €): `3.600,00 €`\n- − 10 % Rabatt (`360,00 €`) = Zieleinkaufspreis `3.240,00 €`\n- − 2 % Skonto (`64,80 €`) = Bareinkaufspreis `3.175,20 €`\n- + Bezugskosten `45,00 €` = **Einstandspreis `3.220,20 €`**\n\n**Lieferant B:**\n- Listenpreis (20 × 172 €): `3.440,00 €`\n- − 5 % Rabatt (`172,00 €`) = `3.268,00 €` (frei Haus = `0 €` Versand)\n- **Einstandspreis `3.268,00 €`**\n\n**Ergebnis:** **Lieferant A** ist um `47,80 €` günstiger.",
        explanation: "Reihenfolge strikt einhalten: Rabatt auf den Listenpreis, Skonto auf den Zieleinkaufspreis (ZEP), Bezugskosten erst am Ende ohne Skontoabzug addieren!"
    },
    {
        id: "ap2_bw_12",
        examLevel: "ap2",
        theme: "pb4-wiso",
        ap2Topic: "pb4-wiso",
        topic: "PB 4 • WiSo BW (offen): Brutto-Netto & Gleichgewichtspreis",
        type: "open-text",
        question: "⚖️ **BaWü WiSo (`FA 033/3` – offene Aufgabe):**\n1. Ein lediger Angestellter (26 Jahre, kinderlos, Kirchensteuer `8 %` in BW) verdient `3.800,00 €` brutto. Wie verteilen sich die Sozialversicherungsbeiträge grundsätzlich zwischen Arbeitgeber und Arbeitnehmer und welcher Sonderzuschlag fällt ab 23 Jahren bei Kinderlosigkeit an?\n2. Was passiert auf dem Markt, wenn der Staat unterhalb des Gleichgewichtspreises einen **Höchstpreis** festlegt (Folge für Angebot & Nachfrage)?",
        solution: "1. KV (inkl. Zusatzbeitrag), RV und AV werden **hälftig (50/50)** von Arbeitnehmer und Arbeitgeber getragen. Auch die Pflegeversicherung wird hälftig geteilt, **jedoch** zahlt der Arbeitnehmer ab 23 Jahren ohne Kinder allein den **Beitragszuschlag für Kinderlose** (aktuell 0,6 Prozentpunkte).\n2. Bei einem staatlichen Höchstpreis *unterhalb* des Gleichgewichtspreises ist die **Nachfrage größer als das Angebot** → es entsteht ein **Nachfrageüberhang** (Mangel / Wartelisten / Schwarzmarkt).",
        explanation: "In Baden-Württemberg ist WiSo (`FA 033/3`) komplett **offen** (kein Multiple Choice). Brutto-Netto-Regeln, 8 % Kirchensteuer BW sowie Nachfrage-/Angebotsüberhang müssen frei erklärt werden."
    }
];

function escapeHtmlSimplePlan(str) {
    return String(str == null ? "" : str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function loadSimplePlanState() {
    try {
        const raw = localStorage.getItem(AP2_SIMPLE_PLAN_STORAGE_KEY);
        if (!raw) return { done: {} };
        const parsed = JSON.parse(raw);
        return {
            done: parsed && parsed.done && typeof parsed.done === "object" ? parsed.done : {}
        };
    } catch (e) {
        return { done: {} };
    }
}

function saveSimplePlanState(state) {
    try {
        localStorage.setItem(AP2_SIMPLE_PLAN_STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
        // Ignore storage quota errors
    }
}

function getSimplePlanProgress(state) {
    const total = AP2_SIMPLE_PLAN_STEPS.length;
    let doneCount = 0;
    let nextStep = null;
    AP2_SIMPLE_PLAN_STEPS.forEach(s => {
        if (state.done[s.id]) {
            doneCount++;
        } else if (!nextStep) {
            nextStep = s;
        }
    });
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
    return { doneCount, total, pct, nextStep };
}

function updateAp2PlanSidebarCard() {
    const state = loadSimplePlanState();
    const prog = getSimplePlanProgress(state);

    const activeEl = document.getElementById("ap2-plan-sidebar-active");
    const progEl = document.getElementById("ap2-plan-sidebar-progress");
    const barEl = document.getElementById("ap2-plan-sidebar-bar");

    if (activeEl) {
        activeEl.textContent = prog.nextStep
            ? `Nächster Schritt: ${prog.nextStep.title}`
            : "🎉 Alle 9 Schritte erledigt!";
    }
    if (progEl) {
        progEl.textContent = `${prog.doneCount}/${prog.total} Schritte`;
    }
    if (barEl) {
        barEl.style.width = `${prog.pct}%`;
    }
}

function renderAp2PersonalPlan() {
    const root = document.getElementById("ap2-personal-plan-root");
    if (!root) return;

    const state = loadSimplePlanState();
    const prog = getSimplePlanProgress(state);

    const rowsHtml = AP2_SIMPLE_PLAN_STEPS.map(step => {
        const isDone = !!state.done[step.id];
        const isNext = prog.nextStep && prog.nextStep.id === step.id;

        let border = "#cbd5e1";
        let bg = "#ffffff";
        let badgeBg = "#e0e7ff";
        let badgeColor = "#312e81";

        if (isDone) {
            bg = "#f0fdf4";
            border = "#86efac";
            badgeBg = "#dcfce7";
            badgeColor = "#166534";
        } else if (step.kind === "buffer") {
            bg = "#fffbeb";
            border = "#fcd34d";
            badgeBg = "#fef3c7";
            badgeColor = "#92400e";
        } else if (step.kind === "review") {
            bg = "#ecfdf5";
            border = "#6ee7b7";
            badgeBg = "#d1fae5";
            badgeColor = "#065f46";
        } else if (isNext) {
            border = "#4f46e5";
        }

        const actions = [];
        if (step.theme) {
            const btnLabel = step.kind === "review" ? "Alle AP2 mixen →" : "Aufgaben üben →";
            actions.push(`
                <button type="button" onclick="launchAp2PlanAction('theme', '${step.theme}')"
                    style="padding: 0.42rem 0.78rem; border-radius: 7px; border: none; background: #4f46e5; color: #ffffff; font-size: 0.8rem; font-weight: 700; cursor: pointer; white-space: nowrap;">
                    ${btnLabel}
                </button>
            `);
        }
        if (step.examId) {
            actions.push(`
                <button type="button" onclick="launchAp2PlanAction('exam', '${step.examId}')"
                    style="padding: 0.42rem 0.78rem; border-radius: 7px; border: 1px solid #cbd5e1; background: #f8fafc; color: #1e293b; font-size: 0.8rem; font-weight: 700; cursor: pointer; white-space: nowrap;">
                    🏛️ ${escapeHtmlSimplePlan(step.examLabel)}
                </button>
            `);
        }
        if (step.tabId) {
            actions.push(`
                <button type="button" onclick="launchAp2PlanAction('tab', '${step.tabId}')"
                    style="padding: 0.42rem 0.78rem; border-radius: 7px; border: 1px solid #cbd5e1; background: #f8fafc; color: #1e293b; font-size: 0.8rem; font-weight: 700; cursor: pointer; white-space: nowrap;">
                    📁 BaWü PDFs
                </button>
            `);
        }

        return `
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; background: ${bg}; border: 1.5px solid ${border}; border-radius: 10px; padding: 0.85rem 1.05rem;">
                <div style="display: flex; align-items: flex-start; gap: 0.8rem; flex: 1; min-width: 260px;">
                    <input type="checkbox" ${isDone ? "checked" : ""} onchange="toggleAp2PlanStep('${step.id}')"
                        title="Als erledigt markieren"
                        style="margin-top: 0.25rem; width: 19px; height: 19px; accent-color: #059669; cursor: pointer; flex-shrink: 0;">
                    <div>
                        <div style="display: flex; align-items: center; gap: 0.45rem; flex-wrap: wrap; margin-bottom: 0.2rem;">
                            <span style="background: ${badgeBg}; color: ${badgeColor}; font-size: 0.74rem; font-weight: 800; padding: 0.14rem 0.5rem; border-radius: 6px;">${escapeHtmlSimplePlan(step.badge)}</span>
                            <span style="font-size: 0.78rem; font-weight: 700; color: #475569;">📅 ${escapeHtmlSimplePlan(step.dates)}</span>
                            ${isNext && !isDone ? '<span style="background: #eef2ff; color: #4338ca; border: 1px solid #c7d2fe; font-size: 0.7rem; font-weight: 800; padding: 0.1rem 0.45rem; border-radius: 999px;">👉 Jetzt dran</span>' : ''}
                        </div>
                        <div style="font-size: 0.98rem; font-weight: 800; color: #0f172a; ${isDone ? 'text-decoration: line-through; opacity: 0.7;' : ''}">
                            ${escapeHtmlSimplePlan(step.title)}
                        </div>
                        <div style="font-size: 0.83rem; color: #475569; margin-top: 0.2rem; line-height: 1.4;">
                            ${escapeHtmlSimplePlan(step.keywords)}
                        </div>
                    </div>
                </div>
                <div style="display: flex; align-items: center; gap: 0.45rem; flex-wrap: wrap;">
                    ${actions.join("")}
                </div>
            </div>
        `;
    }).join("");

    root.innerHTML = `
        <div style="max-width: 960px; margin: 0 auto;">
            <div style="background: #eef2ff; border: 1.5px solid #c7d2fe; border-radius: 12px; padding: 1.1rem 1.25rem; margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
                <div>
                    <h3 style="margin: 0 0 0.25rem 0; font-size: 1.2rem; color: #1e1b4b; font-weight: 800;">
                        🗺️ AP2 Lernplan nach Themen (FIAE • BaWü)
                    </h3>
                    <div style="font-size: 0.85rem; color: #3730a3;">
                        Start: <strong>Sa 26.12.2026 (ab heute)</strong> • Ziel: <strong>AP2 ab Mai 2027</strong> • Sprache: <strong>Python</strong> • inkl. <strong>4 Wochen Puffer &amp; Wiederholung</strong>
                    </div>
                </div>
                <div style="min-width: 210px;">
                    <div style="display: flex; justify-content: space-between; font-size: 0.8rem; font-weight: 800; color: #312e81; margin-bottom: 0.25rem;">
                        <span>${prog.doneCount} / ${prog.total} Schritte erledigt (${prog.pct}%)</span>
                        <button type="button" onclick="resetAp2PersonalPlan()" style="background: none; border: none; color: #64748b; font-size: 0.76rem; font-weight: 700; cursor: pointer; text-decoration: underline; padding: 0;">
                            ↺ Reset
                        </button>
                    </div>
                    <div style="height: 8px; background: #cbd5e1; border-radius: 999px; overflow: hidden;">
                        <div style="height: 100%; width: ${prog.pct}%; background: #10b981;"></div>
                    </div>
                </div>
            </div>

            <div style="display: flex; flex-direction: column; gap: 0.65rem;">
                ${rowsHtml}
            </div>

            <div style="margin-top: 1rem; background: #fffbeb; border: 1px solid #fde68a; border-radius: 10px; padding: 0.8rem 1rem; font-size: 0.84rem; color: #78350f; line-height: 1.45;">
                <strong>📌 Parallel ab Februar 2027 – Betriebliche Projektarbeit (50 % der Gesamtnote!):</strong>
                Antrag (80 h Planung, ab Feb./März) → Umsetzung &amp; Doku (eine PDF ≤ 4 MB, IHK-Fristen prüfen) → Präsentation &amp; Fachgespräch (15 + 15 Min. nach den schriftlichen Klausuren).
            </div>
        </div>
    `;

    updateAp2PlanSidebarCard();
}

function toggleAp2PlanStep(stepId) {
    const state = loadSimplePlanState();
    state.done[stepId] = !state.done[stepId];
    saveSimplePlanState(state);
    renderAp2PersonalPlan();
}

function launchAp2PlanAction(type, target) {
    if (type === "tab") {
        if (typeof switchAp2Tab === "function") switchAp2Tab(target);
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

function resetAp2PersonalPlan() {
    if (typeof confirm === "function" && !confirm("Lernplan-Häkchen wirklich zurücksetzen?")) {
        return;
    }
    saveSimplePlanState({ done: {} });
    renderAp2PersonalPlan();
}

if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", function () {
        updateAp2PlanSidebarCard();
    });
}

window.AP2_SIMPLE_PLAN_STEPS = AP2_SIMPLE_PLAN_STEPS;
window.AP2_BAWUE_EXTRA_QUESTIONS = AP2_BAWUE_EXTRA_QUESTIONS;
window.renderAp2PersonalPlan = renderAp2PersonalPlan;
window.updateAp2PlanSidebarCard = updateAp2PlanSidebarCard;
window.toggleAp2PlanStep = toggleAp2PlanStep;
window.launchAp2PlanAction = launchAp2PlanAction;
window.resetAp2PersonalPlan = resetAp2PersonalPlan;
