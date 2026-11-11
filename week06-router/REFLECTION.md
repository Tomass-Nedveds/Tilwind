# Individuālā refleksija

Aizpildiet šo daļu individuāli nodarbības beigās, **neizmantojot mākslīgā intelekta rīkus**.

Ieteicamais kopējais apjoms: **aptuveni 200–300 vārdi**.

---

**1. `Link` pret `<a>`**

Ar `NavLink` nebija pilnas lapas pārlādes un jauna dokumenta pieprasījuma. Ierakstītais teksts palika. Ar parastu `<a>` lapa pārlādējās un ievadītais teksts pazuda.

---

**2. Kas izdzīvo pāreju**

Filtrs saglabājās, jo tas glabājas `ProjectSection`. Ierakstītais teksts pazuda, jo forma tika izveidota no jauna. Pievienotais projekts saglabājās, jo tas glabājas `App`.

---

**3. Adrese kā dati**

Pēc F5 projekts tiek atrasts pēc ID adresē `/projects/p1`. Trešais izmēģinājums parādīja, ka vispirms jāpārbauda `loading` stāvoklis un tikai pēc tam jāmeklē projekts. Tas novērš kļūdainu paziņojumu, ka projekts nav atrasts, kamēr dati vēl ielādējas.

---

**4. Kopīgais rāmis**

Mobilā izvēlne neaizvērās, jo `Header` atrodas `Layout` un netiek izveidots no jauna, pārejot uz citu lapu. Bez `<Outlet />` netiktu attēlots attiecīgās lapas saturs.