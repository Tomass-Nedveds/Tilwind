# Individuālā refleksija

Aizpildiet šo daļu individuāli nodarbības beigās, **neizmantojot mākslīgā intelekta rīkus**.

Ieteicamais kopējais apjoms: **aptuveni 200–300 vārdi**.

---

**1. Kad `fetch` nemet kļūdu?**

`fetch` pats neuzskata 404 un 500 par kļūdām, tāpēc pārbaudu `response.ok`. Ja atbilde nav veiksmīga, tiek parādīta kļūda.

---

**2. `any` un `unknown`**

`any` ļauj izmantot datus bez pārbaudes, tāpēc var rasties kļūdas. `unknown` liek vispirms pārbaudīt datu tipu. `as Project[]` tikai pasaka TypeScript, kādu tipu sagaidīt, bet type guard reāli pārbauda datus.


---

**3. Sveša API dati**

Izveidojām savu `CurrentWeather` tipu, lai lietotnē būtu vienādi un saprotami nosaukumi. Ja API mainītu lauku nosaukumus, būtu jāpielāgo tikai datu pārveidošanas vieta.

---

**4. Lietotāja skatījums**

Ar DevTools pārbaudīju lēnu tīklu. Pirms ielādes stāvokļiem lapa izskatījās tukša un lietotājs nesaprata, vai dati tiek ielādēti. Tagad tiek parādīts ielādes paziņojums, kamēr dati tiek saņemti.