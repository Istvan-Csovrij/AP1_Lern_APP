# 🎓 AP2 FIAE 8-Wochen-Lernplan (Fachinformatiker Anwendungsentwicklung)

**Ausrichtung:** IHK & Baden-Württemberg (FA 234 / AO 2020)  
**Zeitraum:** 8 Wochen (40 aktive Lerntage + 1 Ruhe-/Puffertag pro Woche)  
**Tagespensum:** 1,5 bis 2 Stunden pro Tag  
**Portal-Link:** https://istvan-csovrij.github.io/AP1_Lern_APP/ap1_portal_2026_x92/index.html?v=174 *(Modus oben auf „AP2 Prüfung“ stellen)*

---

## 📊 Prüfungsstruktur & Gewichtung (AP2 = 80 % der Gesamtnote)

| Prüfungsbereich | Richtzeit | Punkte | Gewichtung | Schwerpunkte |
| :--- | :---: | :---: | :---: | :--- |
| **PB 2: Planen eines Softwareproduktes** | 90 Min. | 100 Pkt. | **10 %** | UML, ERD/3NF, Architektur, Design Patterns, Scrum, Kalkulation, Security |
| **PB 3: Entwicklung & Umsetzung von Algorithmen** | 90 Min. | 100 Pkt. | **10 %** | Pseudocode, 2D-Arrays, Trace-Tabellen, SQL, OOP/SOLID, Testing, Clean Code |
| **PB 4: Wirtschafts- und Sozialkunde (WiSo)** | 60 Min. | 100 Pkt. | **10 %** | Arbeitsrecht, BBiG, BetrVG, KSchG, BGB-Kaufrecht, Rechtsformen |
| **Betriebliche Projektarbeit + Präsentation/Fachgespräch** | — | 100 Pkt. | **50 %** | Projektdokumentation (50 %) + Präsentation 15 Min. & Fachgespräch 15 Min. (50 %) |

> **Wichtige Bestehensregeln (IHK):**
> - Gesamtergebnis (AP1 20 % + AP2 80 %) muss mindestens **50 Punkte** betragen.
> - Im Teil 2 (AP2) mindestens **50 Punkte** insgesamt, in mindestens **3 von 4** Prüfungsbereichen mindestens ausreichend (50 Pkt.) und **kein** Bereich unter **30 Punkten (ungenügend)**.

---

## ⏱️ Optimaler Tagesablauf (1,5 – 2 Stunden)

1. **20 Min. – Theorie & Wiederholung:** Kernkonzepte/Formeln kurz durchgehen + offene Karten aus der *Merkliste* wiederholen.
2. **60 Min. – Aktives Üben:** Aufgaben im AP2-Portal (*Modus: Offene Aufgaben / BaWü*) schriftlich oder auf Papier/Zeichenboard lösen.
3. **20–30 Min. – Musterlösungs-Abgleich:** Eigene Lösung Punkt für Punkt mit der IHK-Musterlösung vergleichen, Fehler notieren, schwere Aufgaben mit ⭐ markieren.

---

## 📅 Woche 1 – PB 2 Fundament: Datenmodellierung & UML-Klassendiagramme

*Ziel: Sichere Punkte bei den absoluten Klassikern der Softwareplanung (ERD, 3NF, Klassendiagramm).*

- [ ] **Tag 1 (1,5–2 h) – ERD & Beziehungen (1:1, 1:n, n:m):** Kardinalitäten (Chen & Krähenfuß), Auflösung von n:m-Beziehungen über Zwischentabellen, Primär- & Fremdschlüssel. *(Portal: `PB 2/3: UML-Diagramme & Modellierung`)*
- [ ] **Tag 2 (1,5–2 h) – Datenbank-Normalisierung (1NF, 2NF, 3NF):** Unnormalisierte Tabelle (z. B. CSV/Beleg) schrittweise bis zur 3. Normalform überführen, Anomalien (Einfüge-, Änderungs-, Löschanomalie) begründen. *(Portal: `PB 2: Softwareprodukt planen`)*
- [ ] **Tag 3 (1,5–2 h) – UML-Klassendiagramm (Grundlagen):** Sichtbarkeiten (`+`, `-`, `#`), Attribute, Methoden, Datentypen, Konstruktoren, abstrakte Klassen & Interfaces. *(Portal: `PB 2/3: UML-Diagramme & Modellierung`)*
- [ ] **Tag 4 (1,5–2 h) – UML-Klassendiagramm (Beziehungen):** Assoziation vs. Aggregation vs. Komposition, Generalisierung (Vererbung), Realisierung, Multiplizitäten korrekt zeichnen (Zeichenboard/Papier).
- [ ] **Tag 5 (1,5–2 h) – Praxis-Transfer PB 2:** 2 komplette Datenmodell- & UML-Aufgaben unter Zeitdruck (je 25 Min.) zeichnen und gegen Musterlösung prüfen. *(Portal: `PB 2: Softwareplanung` im AP2-Hub)*
- [ ] **Tag 6–7 – Wochen-Review & Ruhetag:** Merkliste der Woche 1 durchgehen (30 Min.), danach bewusste Pause.

---

## 📅 Woche 2 – PB 2 Architektur, UML-Verhalten, Design Patterns & Agilität

*Ziel: Verhaltensdiagramme, moderne Softwarearchitektur, Security & Projektplanung sicher beherrschen.*

- [ ] **Tag 6 (1,5–2 h) – UML Use-Case- & Aktivitätsdiagramm:** Akteure, Systemgrenze, `<<include>>` vs. `<<extend>>`, Swimlanes, Verzweigung/Parallelisierung (`fork`/`join`). *(Portal: `PB 2/3: UML-Diagramme & Modellierung`)*
- [ ] **Tag 7 (1,5–2 h) – UML Sequenz- & Zustandsdiagramm:** Lebenslinien, synchrone vs. asynchrone Nachrichten, Rückgabepfeile, Interaktionsrahmen (`alt`, `opt`, `loop`), Zustandsübergänge mit Guards.
- [ ] **Tag 8 (1,5–2 h) – Entwurfsmuster (Design Patterns):** Singleton, Factory Method, Observer, Strategy, MVC & Schichtenarchitektur (3-Tier, Microservices vs. Monolith) mit Vor-/Nachteilen erklären. *(Portal: `PB 2: Softwareprodukt planen`)*
- [ ] **Tag 9 (1,5–2 h) – Schnittstellen, REST, JSON & Security:** HTTP-Methoden (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), Statuscodes, JWT (Header/Payload/Signature), OAuth2, OWASP Top 10 (SQL-Injection, XSS, CSRF), DSGVO & TOMs.
- [ ] **Tag 10 (1,5–2 h) – Lasten-/Pflichtenheft & Scrum:** Rollen (Product Owner, Scrum Master, Dev-Team), Artefakte (Product/Sprint Backlog, Increment), Events (Daily, Review, Retro), User Stories, DoD, Netzplantechnik.
- [ ] **Wochen-Review & Ruhetag:** 15 gemischte PB-2-Fragen aus dem Portal + Merkliste abarbeiten.

---

## 📅 Woche 3 – PB 3 Algorithmen-Kern: Pseudocode, Schleifen & 2D-Arrays

*Ziel: Code lesen, Schreibtischtests fehlerfrei ausführen und eigene Algorithmen sauber nach IHK-Standard schreiben.*

- [ ] **Tag 11 (1,5–2 h) – Schreibtischtests & Trace-Tabellen:** Variablenverlauf spaltenweise protokollieren (`i`, `j`, `summe`, Abbruchbedingungen), Off-by-One-Fehler sicher vermeiden. *(Portal: `PB 3: Algorithmen & Logik`)*
- [ ] **Tag 12 (1,5–2 h) – Pseudocode schreiben (Kontrollstrukturen):** `WENN-DANN-SONST`, `FÜR`, `SOLANGE`, Funktionen mit Parametern & `RÜCKGABE`, Rabatt-/Staffellogik & Validierungsfunktionen.
- [ ] **Tag 13 (1,5–2 h) – 2D-Arrays & Matrizen:** Verschachtelte Schleifen (`keyData[i][j]`, Zeilen-/Spaltensummen, Maximum/Minimum finden, vorzeitiger Abbruch zur Laufzeitoptimierung). *(Auch `checkAuthority`-Aufgaben trainieren!)*
- [ ] **Tag 14 (1,5–2 h) – Such- & Sortieralgorithmen:** Lineare Suche vs. Binäre Suche (Voraussetzung: sortiertes Array!), Bubble Sort, Selection Sort, Insertion Sort & Laufzeitkomplexität (O-Notation: $O(1), O(\log n), O(n), O(n^2)$).
- [ ] **Tag 15 (1,5–2 h) – Debugging & Code-Optimierung:** Typische Prüfungsfehler in gegebenem Code finden (Endlosschleifen, falsche Indizes, `=` vs. `==`, Integer-Division, fehlendes `break`/Null-Check).
- [ ] **Wochen-Review & Ruhetag:** 3 Pseudocode-Aufgaben handschriftlich auf Papier schreiben + Musterlösung abgleichen.

---

## 📅 Woche 4 – PB 3 Datenbanken (SQL), Software-Testing & Clean Code

*Ziel: Sichere Punkte bei mehrstufigem SQL, systematischem Testen und OOP/Clean-Code-Fragen.*

- [ ] **Tag 16 (1,5–2 h) – SQL Grundlagen & JOINs:** `SELECT`, `WHERE`, `IS NULL`, `ORDER BY`, `INNER JOIN`, `LEFT JOIN`, `RIGHT JOIN`, Tabellen-Aliase, Datenmanipulation (`INSERT`, `UPDATE`, `DELETE`, `CREATE TABLE`). *(Portal: `PB 3: Algorithmen & Logik`)*
- [ ] **Tag 17 (1,5–2 h) – Komplexes SQL:** Aggregatfunktionen (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`), `GROUP BY` vs. `HAVING`, verschachtelte Unterabfragen (Subqueries), Transaktionen (ACID).
- [ ] **Tag 18 (1,5–2 h) – Black-Box-Testing:** Äquivalenzklassenbildung (gültige & ungültige Klassen), Grenzwertanalyse (exakt am Rand ±1), Entscheidungstabellen. *(Portal: `PB 3: Software-Testen & Clean Code`)*
- [ ] **Tag 19 (1,5–2 h) – White-Box-Testing & Unit-Tests:** Anweisungs-, Zweig- und Pfadüberdeckung (C0/C1/C2), zyklomatische Komplexität nach McCabe ($v(G) = E - N + 2$ bzw. Entscheidungen + 1), Arrange-Act-Assert & Mocking.
- [ ] **Tag 20 (1,5–2 h) – OOP, SOLID, Clean Code & Git:** Kapselung, Polymorphie, Dependency Injection, SOLID-Prinzipien, KISS/DRY/YAGNI, `git merge` vs. `git rebase`, CI/CD-Pipelines.
- [ ] **Wochen-Review & Ruhetag:** Alle SQL- & Test-Aufgaben in `PB 3` und `fiae-testing` wiederholen.

---

## 📅 Woche 5 – PB 4 WiSo komplett (Sichere Punkte in 60 Minuten!)

*Ziel: WiSo ist der berechenbarste Bereich – hier sind 80–95 Punkte realistisch machbar.*

- [ ] **Tag 21 (1,5–2 h) – Berufsausbildung & Arbeitsrecht:** BBiG (Probezeit 1–4 Monate, Kündigungsfristen, Pflichten), Arbeitszeitgesetz (ArbZG), Bundesurlaubsgesetz (BUrlG), Entgeltfortzahlung, Mutterschutz/Jugendarbeitsschutz. *(Portal: `PB 4: WiSo`)*
- [ ] **Tag 22 (1,5–2 h) – Kündigungsschutz & Betriebsverfassung:** KSchG (Wartezeit 6 Monate, >10 MA, betriebs-/personen-/verhaltensbedingt, Sozialauswahl, Abmahnung), Betriebsrat (BetrVG: Mitbestimmung vs. Anhörung), JAV, Tarifautonomie & Friedenspflicht.
- [ ] **Tag 23 (1,5–2 h) – Sozialversicherung & Gehalt:** Die 5 Säulen (KV, PV, RV, AV, UV – wer zahlt wie viel?), Brutto-Netto-Rechnung, Beitragsbemessungsgrenze, Lohnsteuerklassen.
- [ ] **Tag 24 (1,5–2 h) – BGB Vertrags- & Kaufrecht:** Rechts-/Geschäftsfähigkeit, Willenserklärungen, Vertragstypen (Kauf-, Werk-, Dienst-, Mietvertrag, SLA), Kaufvertragsstörungen: Sachmängelhaftung (§§ 437, 439 BGB: Nacherfüllung vor Rücktritt/Minderung/Schadensersatz), Lieferverzug, Rügepflicht (§ 377 HGB).
- [ ] **Tag 25 (1,5–2 h) – Unternehmensformen, Markt & Datenschutz:** Einzelunternehmen, OHG, KG, GmbH, UG, AG (Haftung, Kapital, Organe), Marktformen (Monopol/Oligopol/Polypol), Konjunktur, Nachhaltigkeit & Arbeitssicherheit.
- [ ] **Wochen-Review & Ruhetag:** Komplette **Prüfung AP2-3 (PB 4 WiSo – 100 Pkt.)** im Portal bearbeiten und auswerten.

---

## 📅 Woche 6 – BaWü-Spezial, Projektkalkulation & Originalprüfungen

*Ziel: Spezifische Baden-Württemberg-Aufgabentypen (FA 234) sicher beherrschen.*

- [ ] **Tag 26 (1,5–2 h) – Wirtschaftlichkeit & Kennzahlen:** Deckungsbeitrag, Break-Even-Point, Amortisationsdauer, ROI, Make-or-Buy-Entscheidung, Nutzwertanalyse (gewichtet). *(Portal: `BaWü FIAE Original-Aufgaben`)*
- [ ] **Tag 27 (1,5–2 h) – BaWü-Klassiker (Kunden-ABC & Aufwandschätzung):** Kunden-ABC-Analyse (Pareto 80/20), Function-Point-Verfahren / Story Points, Stundensatz- & Projektkalkulation, Rabatt-/Skonto-Staffeln.
- [ ] **Tag 28 (1,5–2 h) – Original BaWü AP2 W22/23 (FA 234 SolarTech):** Aufgabe 1 (Softwarearchitektur/OOP) & Aufgabe 2 (VLSM-Subnetzplanung Anlage 3) im Portal bearbeiten (`AP2-BW W22/23: SolarTech FA 234`).
- [ ] **Tag 29 (1,5–2 h) – Original BaWü AP2 W22/23 (FA 234 SolarTech):** Aufgabe 3 (Handelskalkulation Anlage 4 & Nutzwertanalyse Anlage 5/6) fertigstellen und komplett gegen Musterlösung auswerten.
- [ ] **Tag 30 (1,5–2 h) – BaWü Original-PDFs (2023–2024/25):** Im AP2-Hub (`📁 53 Originalprüfungen`) eine aktuelle Sommer-24- oder Winter-24/25-Prüfung (PB 2 oder PB 3) durcharbeiten.
- [ ] **Wochen-Review & Ruhetag:** Alle Rechenformeln auf 1 DIN-A4-Spickzettel zum Auswendiglernen zusammenfassen.

---

## 📅 Woche 7 – Echtzeit-Prüfungssimulationen (90-Min.-Modus!)

*Ziel: Zeitmanagement unter realen Prüfungsbedingungen trainieren (1 Punkt ≈ 0,9 Minuten!).*

- [ ] **Tag 31 (2 h) – 90-Min.-Simulation PB 2:** `Prüfung AP2-1: PB 2 – Planen eines Softwareproduktes` im **90-Min.-Simulationsmodus** schreiben + 30 Min. ehrlich im Korrekturrand bewerten.
- [ ] **Tag 32 (2 h) – 90-Min.-Simulation PB 3:** `Prüfung AP2-2: PB 3 – Entwicklung und Umsetzung von Algorithmen` im **90-Min.-Simulationsmodus** schreiben + Fehleranalyse.
- [ ] **Tag 33 (1,5 h) – 60-Min.-Simulation PB 4 WiSo:** `Prüfung AP2-3: PB 4 – Wirtschafts- und Sozialkunde` unter Zeitdruck (60 Min.) lösen + Lücken nachschlagen.
- [ ] **Tag 34 (2 h) – Ganzheitliche FIAE-Simulation I:** `Prüfung AP2-4: E-Commerce & Microservices (BaWü Sommer 2024)` komplett lösen + Musterlösung abgleichen.
- [ ] **Tag 35 (2 h) – Ganzheitliche FIAE-Simulation II:** `Prüfung AP2-5: IoT-Flottenmanagement (BaWü Winter 2024/25)` komplett lösen + schwächste 3 Themen für Woche 8 notieren.
- [ ] **Wochen-Review & Ruhetag:** Nur Statistik & Fehlerliste ansehen, Kopf frei bekommen.

---

## 📅 Woche 8 – Generalprobe, Projektarbeit (50 %) & Feinschliff

*Ziel: Schwachstellen schließen, Projektarbeit/Fachgespräch absichern und ruhig in die Prüfung gehen.*

- [ ] **Tag 36 (1,5–2 h) – Gezielter Schwachstellen-Drill:** Nur die markierten Fragen (⭐ Merkliste) und die 2 schwächsten Themenbereiche aus Woche 7 wiederholen.
- [ ] **Tag 37 (1,5–2 h) – Dynamische 100-Punkte-Zufallsprüfung (AP2):** Eine komplette `Zufallsprüfung` im Portal als Generalprobe absolvieren.
- [ ] **Tag 38 (1,5–2 h) – Projektarbeit & Dokumentation (50 % Note!):** Projektdoku gegen IHK-Kriterien prüfen (Ist-/Soll-Analyse, Wirtschaftlichkeit/Amortisation, Zeitplan Soll vs. Ist, Testprotokoll, Quellcode-Auszüge, Glossar).
- [ ] **Tag 39 (1,5–2 h) – Fachgespräch-Vorbereitung:** Typische Prüferfragen zum eigenen Projekt üben (Warum diese Architektur/DB/Sprache? Wie wurde getestet? Datenschutz/DSGVO? Sicherheit/SQL-Injection? Amortisation?).
- [ ] **Tag 40 (max. 45 Min. – Tag vor der Prüfung):** Kein neuer Stoff mehr! Nur 1× Formelblatt/Merkliste überfliegen, Prüfungsmaterial packen (Ausweis, Einladung, nicht-programmierbarer Taschenrechner, Lineal/Geodreieck, 2 dokumentenechte Stifte, Wasser), früh schlafen.

---

## 💡 Goldene IHK-Prüfungstipps für die AP2 (FIAE)

1. **Aufgabenstellung genau lesen:** Wenn *„Nennen Sie zwei Gründe“* steht, bewertet die IHK nur die ersten zwei!
2. **Teilpunkte sichern:** Bei Rechenaufgaben immer Formel + Rechenweg hinschreiben (Folgefehler geben volle Teilpunkte!). Bei Pseudocode auch bei Unsicherheit die klare Struktur (`FÜR`, `WENN`, `RÜCKGABE`) notieren.
3. **Zeit pro Punkt:** 90 Minuten ÷ 100 Punkte = **0,9 Min. pro Punkt** (eine 10-Punkte-Aufgabe darf maximal 9 Minuten dauern). Wenn du feststeckst: weitergehen und am Ende zurückkehren!
4. **Diagramme sauber zeichnen:** Klassen-/Attribut-/Methoden-Kästchen, klare Pfeilspitzen (Vererbung = leeres Dreieck, Interface = gestricheltes leeres Dreieck, Komposition = ausgefüllte Raute) und Multiplizitäten nie vergessen!
