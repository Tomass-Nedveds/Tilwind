# Individuālā refleksija

Aizpildiet šo daļu individuāli nodarbības beigās, **neizmantojot mākslīgā intelekta rīkus**.

Ieteicamais kopējais apjoms: **aptuveni 200–300 vārdi**.

---

**1. Kontrolēts lauks**

Teksts neparādījās, jo bija `value`, bet nebija `onChange`. React neļāva mainīt lauka vērtību.

**2. Stāvoklis nav parasts mainīgais**

`hello` uzreiz neparādījās. Kad rakstīju citā laukā, teksts parādījās, jo notika pārzīmēšana. `console.log` parādīja veco vērtību, jo React stāvokli atjaunina vēlāk.

**3. Kur dzīvo stāvoklis**

Projekti atrodas `App`, jo tos izmanto vairākas komponentes. Filtrs atrodas `ProjectSection`, jo tas vajadzīgs tikai tur.

**4. Pašu hook**

`localStorage` var būt nederīgi vai veci dati. `isProjectList` pārbauda, vai dati ir pareizā formātā. `useEffect` nav vajadzīgs, jo dati tiek nolasīti sākumā un saglabāti, kad tiek atjaunināts stāvoklis.