# Individuālā refleksija

Aizpildiet šo daļu individuāli nodarbības beigās, **neizmantojot mākslīgā intelekta rīkus**.

Ieteicamais kopējais apjoms: **aptuveni 200–300 vārdi**.

---

**1. Divi pieprasījumi**

Dev režīmā React izsauca efektu divreiz, lai pārbaudītu, vai tas darbojas pareizi. Pirmais pieprasījums tika atcelts, bet otrais izdevās. Bez tīrīšanas abi pieprasījumi turpinātos un varētu radīt lieku darbu.

---

**2. Atkarību masīvs**

Network cilnē bija redzami atkārtoti pieprasījumi. Efekts mainīja stāvokli, tas izraisīja pārzīmēšanu, un efekts izpildījās vēlreiz. `tsc` un linteris kļūdu neatrada, jo kods bija sintaktiski pareizs, bet loģiski nepareizs.

---

**3. Kur dzīvo ielāde**

Pārvietojoties pa izvēlni, `projects.json` netika ielādēts atkārtoti, jo tas glabājas `App`. Savukārt `forecast` tika ielādēts atkārtoti, jo tas glabājas `WeatherCard`, kas tiek izveidots no jauna. Ceturtajā izmēģinājumā, aizejot no Dashboard, laikapstākļu pieprasījums tika atcelts.

---

**4. Kad vajag `useEffect`**

`useEffect` vajadzīgs darbībām, kas saistītas ar ārējām sistēmām, piemēram, API pieprasījumiem vai lapas ritināšanu. Formas lauka vērtībai un filtram tas nav vajadzīgs, jo tās ir parasts React stāvoklis. Piemēram, CampusFlow filtra maiņai pietiek ar `useState`.