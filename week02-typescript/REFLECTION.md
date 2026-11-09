# Individuālā refleksija

Aizpildiet šo daļu individuāli nodarbības beigās, **neizmantojot mākslīgā intelekta rīkus**.

Ieteicamais kopējais apjoms: **aptuveni 200–300 vārdi**.


---

**1. Ko deva tipi?**

JavaScript pārbauda kļūdas darbības laikā, bet TypeScript palīdz tās atrast jau rakstīšanas laikā. Piemēram, TypeScript parādīja kļūdu, kad funkcijai nodevu nepareiza tipa vērtību. Es izmainīju vērtību uz pareizo tipu.

---

**2. `null` un `querySelector`**

TypeScript uzskata, ka rezultāts var būt `null`, jo meklētais HTML elements var neeksistēt. Es izmantoju `if (!element) return`, lai pārbaudītu, vai elements eksistē, pirms to izmantoju.

---

**3. Dati no ārpuses**

`JSON.parse` tikai pārveido tekstu par JavaScript datiem, bet nepārbauda, vai tie ir pareizā formātā. Arī norādīts TypeScript tips negarantē datu pareizību.

`innerHTML` var izpildīt ļaunprātīgu HTML vai JavaScript kodu. Tāpēc lietotāja tekstam drošāk izmantot `textContent`.

---

**4. Jūsu vērtējums**

TypeScript var būt lieks ļoti mazos projektos, kur ir tikai dažas vienkāršas funkcijas. Taču lielos projektos tas ir ļoti noderīgs, jo palīdz atrast kļūdas, saprast datu struktūru un uzturēt kodu.