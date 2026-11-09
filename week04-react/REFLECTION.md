# Individuālā refleksija

Aizpildiet šo daļu individuāli nodarbības beigās, **neizmantojot mākslīgā intelekta rīkus**.

---

Ieteicamais kopējais apjoms: **aptuveni 200–300 vārdi**.
**1. Props tipi**

Kļūda parādījās redaktorā un pēc `npm run build`, jo TypeScript pārbaudīja nepareizus props. JavaScript projektā šāda kļūda varētu parādīties tikai darbības laikā vai vispār palikt nepamanīta.

---

**2. Kas pārnāca, kas pazuda**

`types.ts`, `guards.ts` un `api.ts` varēja pārnest, jo tie nebija atkarīgi no React. `render.ts` izmantoja DOM elementus un tiešu HTML attēlošanu, tāpēc tas bija jāpielāgo React.

---

**3. Funkcija kā prop**

`ErrorBox` neielādē projektus pats, jo tā atbildība ir tikai par kļūdas attēlošanu. Ja tas pats izsauktu `fetchProjects()`, komponentes būtu ciešāk saistītas.

`onClick={onRetry}` izsauc funkciju pēc klikšķa, bet `onClick={onRetry()}` izsauc to uzreiz.

---

**4. `key` un stāvoklis**

Izmantoju `project.id`, jo tas ir unikāls un nemainās, atšķirībā no masīva indeksa. Brīdinājumu par trūkstošu `key` parādīja React konsolē, bet TypeScript šo kļūdu neuztvēra.

Filtrs `Done` glabājas komponentes stāvoklī (`useState`). Jauni props to neizdzēš, jo props un komponentes lokālais stāvoklis ir atšķirīgas lietas.