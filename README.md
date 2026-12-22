# HAIN

> Tags stehen die Tore offen. Nach dem Gong gehört das Labyrinth den Klirrern.

Koop-Labyrinthspiel fürs Handy, in 3D, für einen bis sechs Läufer.

**Spielen:** https://olfbert.github.io/hain/

**Zum ersten Mal dabei?** [Anleitung für Erstspieler](https://olfbert.github.io/hain/anleitung.html). Im Spiel führt dich außerdem eine Einführung mit Pfeilen durch den ersten Tag.

![Allee zum Großen Rad](bilder/allee.jpg)

![Der Hain am Nachmittag](bilder/hain.jpg)

## Worum es geht

Ihr sitzt auf einer Lichtung fest, umgeben von 13 Meter hohen Mauern. Am Tag sammelt ihr, baut und erkundet. Eine Minute vor Sonnenuntergang schlägt der Gong, dann schließen sich die vier Tore. Wer draußen bleibt, muss die Nacht überstehen.

- **Tag:** Holz hacken, Stein brechen, Fasern schneiden, Rüben anbauen. An der Werkbank entstehen Fackeln, Speere, Verbände, Klapperdosen, Laufschuhe und ein großer Rucksack. Fünf Bauten: Schlafhütte, zweites Beet, Steinofen, Wachturm, Schmiede.
- **Verstecke:** Im Hain frei aufstellen, wo ihr wollt. Das Laubversteck ist billig und hat Platz für einen; schnüffelt ein Klirrer daran, musst du die Luft anhalten. Im Erdloch ist Platz für zwei, und keiner findet euch. Nützlich, sobald die Tore klemmen.
- **Labyrinth:** Vier Größen von 39 × 39 bis 75 × 75 Feldern, in acht Sektoren. Jeder hat sein eigenes Zeichen und sein eigenes Gesicht: überwuchert, versunken, verbrannt, voller Zahnräder oder voller Leuchtpilze. Von jedem Tor führt eine Allee zu einem Wahrzeichen, das über die Mauern ragt. Beim Laufen zeichnest du automatisch eine Karte, am Kartentisch drehst du deine Blätter von Hand zurecht und klebst sie ein. Vom Wachturm aus schaust du mit dem Fernrohr über die Mauern.
- **Kammern:** In alten Lagern macht ihr Feuer und übersteht dort die Nacht. Schatzkammern haben schlafende Wächter. Wer in den Klirrernestern die Brutuhr zerschlägt, hat danach ruhigere Nächte.
- **Ereignisse:** Mal bebt am Tag ein Sektor und seine Mauern wandern, mal kommen Nebel, Regen oder Gewitter. Roter Rauch zeigt einen Abwurf, der nur bis zum Abend liegt. Jede vierte Nacht scheint der Blutmond.
- **Nacht:** Ohne Fackel siehst du draußen kaum etwas. Mauern verschieben sich, ein Sektor bekommt ganz neue Gänge. Die Klirrer, rostige Uhrwerk-Spinnen, hören dich rennen und sehen dein Licht. Im blühenden Efeu bist du sicher, solange dich keiner hineinschlüpfen sieht. Dazu kommen blinde Lauscher, an denen man vorbeischleicht, und der Stelzer, ein Riese mit Scheinwerfer, der kein Feuer fürchtet. Mit der Ausweichrolle entkommst du einem Biss.
- **Fallen:** Stachelplatten (schleichen oder sprinten), Pendelklingen (Timing), Quetschgänge (Schlag abwarten, dann durch), Fallgruben unter hellen, gesprungenen Platten (am Rand vorbei) und Klingeldraht, der Klirrer anlockt (kappen). Klirrer auf der Jagd laufen selbst hinein. Mit Fangeisen von der Werkbank legt ihr eigene Fallen aus.
- **Ausbruch:** Jede Nacht wandert ein anderer Sektor, immer in derselben Reihenfolge von fünf Zeichen. Wer dieses Muster kennt, die drei Hebel umgelegt und das letzte Tor gefunden hat, gibt es am Pult ein und muss 50 Sekunden durchhalten.

Wer allein spielt, bekommt Mira und Tamo als Helfer im Hain (abschaltbar).

![Nachts im Labyrinth](bilder/nacht.jpg)

![Der Stelzer sucht die Gänge ab](bilder/stelzer.jpg)

| | |
|---|---|
| ![Dickicht](bilder/dickicht.jpg) | ![Aschegänge](bilder/asche.jpg) |
| ![Räderwerk](bilder/raederwerk.jpg) | ![Leuchtgrund bei Nacht](bilder/pilze.jpg) |

## Spielregeln frei einstellen

Beim Anlegen einer Welt oder später unter Pause → „Spielregeln“, auch mitten im Spiel:

- **Labyrinth:** Klein, Groß, Riesig oder Endlos (nur beim Anlegen)
- **Tag und Nacht:** Tag 1 bis 15 Minuten, Nacht 30 Sekunden bis 10 Minuten, dazu die Dunkelheit der Nacht
- **Läufer:** euer Leben, Ausdauer bis unbegrenzt, Hunger von aus bis dreifach
- **Klirrer:** Anzahl, Zuwachs pro Nacht, Schaden, Tempo, Gehör, Leben, und ab welcher Nacht Lauscher und Stelzer kommen
- **Ereignisse:** Wetter, Beben und Abwürfe von aus bis ständig
- **Fallen:** Anzahl pro Sektor und Schaden, auch ganz ohne
- **Hain:** Baukosten von kostenlos bis dreifach, und ab welcher Nacht die Tore klemmen. Dann kommen die Klirrer in den Hain, und ihr müsst ihn verteidigen. Wer dabei auf dem Wachturm steht, wird heruntergeschüttelt. Dazu, wie oft die Klirrer an Laubverstecken schnüffeln.
- **Mitspieler:** Helfer an oder aus, höchstens zwei bis sechs Läufer

Fünf Vorlagen als Startpunkt: Normal, Entspannt, Gnadenlos, Blitz (2 + 2 Minuten) und Belagerung.

## Zusammen spielen

Pause → „Freunde einladen“ → Code ansagen oder Link schicken. Die Verbindung läuft direkt von Gerät zu Gerät (WebRTC über PeerJS). Der Gastgeber rechnet und speichert; der Raum ist offen, solange sein Spiel läuft. Inventar und Fortschritt der Gäste liegen in seiner Welt. Gäste können sich eine Kopie der Welt sichern.

## Speichern

Automatisch alle 25 Sekunden und bei jedem Tag- und Nachtwechsel, im Browser (IndexedDB). Beliebig viele Welten.

## Steuerung

| | Handy | Computer |
|---|---|---|
| Laufen | links ziehen | WASD |
| Sprinten / Schleichen | weit / wenig ziehen | Umschalt / C |
| Umsehen | rechts wischen | Maus |
| Handeln | großer Knopf, halten zum Weitermachen | E |
| Zustechen | Speer-Knopf | Linksklick oder F |
| Ausweichrolle | Knopf mit Kreispfeil | R |
| Fackel, Kreidepfeil | eigene Knöpfe | Q, K |
| Verband, Klapperdose | eigene Knöpfe | H, G |
| Fangeisen auslegen | eigener Knopf | T |
| Karte | Minikarte antippen | M |

Die Minikarte zeigt Norden oben, dreht sich mit oder ist ganz aus (unter Pause oder direkt in der Karte).

![Blick vom Wachturm](bilder/turm.jpg)

![Im Erdloch, über dir ein Klirrer](bilder/erdloch.jpg)

![In der Fallgrube](bilder/grube.jpg)

![Im Efeu versteckt](bilder/versteck.jpg)

## Technik

Eine einzige `index.html` ohne Build-Schritt. three.js und PeerJS kommen vom CDN. Mauern, Figuren, Klirrer, Musik und alle Klänge entstehen im Code, die Steintexturen sind mit eigenem Werkzeug berechnet.

Natur-Modelle: [Quaternius – Stylized Nature MegaKit](https://quaternius.com) (CC0). Schriften: Grenze und Grenze Gotisch (SIL Open Font License).
