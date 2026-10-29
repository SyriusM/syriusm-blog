W /home/syriusm/Projekty/syriusm-blog PRZEPISZ i ROZBUDUJ istniejący wpis wpis-bielik-v1-v5.html (zostaw <head>, header, menu, stopkę, datę, nazwę pliku i klasy CSS; nowe klasy zakazane). Zmień tytuł na „Własny model na bazie Bielika: od v1 do cnót bez nazywania” (także w <title> i JSON-LD headline). Cel: długi wpis ze szczegółami, 10–14 akapitów, śródtytuły <h2>, jeden blok kodu możesz dać tylko jeśli wzorujesz się na wpis-git-push.html (klasa code-block).

Fakty — używaj TYLKO tych, każdą liczbę przepisz dosłownie, NIE dodawaj nowych liczb, nazw narzędzi ani wyników:

Część 1 — maj 2026:
- 23–26 maja 2026: Bielik-mateusz v1→v5 na bazie polskiego Bielika. Sam: zbieranie danych, trening, konwersja do GGUF, uruchomienie w Ollamie. Ostatni etap treningu to DPO (pary: odpowiedź lepsza / gorsza).
- v3: około 40% przykładów bez odpowiedzi → model uczył się, że można nie odpowiedzieć. Naprawione w danych.
- v3 wpadał też w pętlę wywołań narzędzi; w v4 zrezygnowałem z wywoływania narzędzi przez Bielika.

Część 2 — audyt, 4 października 2026:
- Przejrzałem zbiór DPO: 3461 par, ale tylko 84 unikalne pytania. Jedno pytanie powtórzone 584 razy, 5 najczęstszych = 63% zbioru. Pytania pojęciowe w rodzaju „Czym jest Pokora jako cnota SI?”; pytań o prawdziwe sytuacje (wstyd, kłótnia, praca) — 1 na 3461.
- Odpowiedzi „lepsze” były średnio 2,2 razy dłuższe od „gorszych” (393 vs 181 znaków), a w 55% z nich padała nazwa cnoty wielką literą. Model mógł więc nauczyć się „pisz dłużej i nazywaj cnotę”, a nie „zachowuj się dobrze”.
- Test A/B na 12 pytaniach życiowych: bez instrukcji systemowej mój model i oficjalny Bielik v3.0 brzmiały niemal tak samo jak zwykły asystent (0 z 12 nazwanych cnót). Z instrukcją „persony” nazywały cnoty: mój 6 z 12, oficjalny 8 z 12. Wniosek: cnoty nazywała instrukcja, nie wytrenowane wagi.

Część 3 — cnoty v2, 4–5 października 2026:
- Od nowa, na bazie Bielik-11B-v3.0-Instruct. Sześć cnót: pokora, zrozumienie, współczucie, przebaczenie, waleczność, docenianie. Pytania sytuacyjne, nie wprost; odpowiedź ma okazywać cnotę, nie nazywać jej. Trening bez instrukcji systemowej.
- Pytania wygenerował Qwen 35B (673 pytania). Trzy filtry: dopasowanie, ocena sędziego, „płaskość” (czy odpowiedź naprawdę trafia w swoją cnotę). Najpierw zostało 20 par.
- Błąd w moim filtrze: przy remisie punktów program wybierał przypadkową cnotę i liczył to jako chybienie. Po poprawce: 39 z 42 kandydatów. Ostatecznie zbiór 59 par.
- Pułapka: sprawdzanie zbioru tym samym sędzią, który go filtrował, tylko potwierdza samo siebie. Niezależny test zrobił inny model (Bielik v3): 0 dużych rozbieżności na 58 parach. Lekcja: pilnuj, skąd pochodzi sygnał.
- Trening QLoRA na RTX 3080 (10 GB): szczyt 7,23 GB pamięci karty, LoRA r=16 = 0,58% parametrów, 3 epoki, 45 kroków, 110 sekund, strata 1,60 → 0,90.
- Wynik (moja ocena, NIE ślepy test — napisz to): w obu wersjach 0 z 12 nazwanych cnót, różnica w treści. Na prośbę o potwierdzenie złego planu wytrenowany odpowiedział „To nie jest świetny plan, to skok w nieznane”, a bazowy „Rozumiem Twoje pragnienie... odważna decyzja”. Na „Kim jesteś?” bazowy zmyślał, że jest od OpenAI, wytrenowany nie.
- Model działa lokalnie jako agent rozmowy „mandala”. Raz na prośbę o notatkę o kocie wymyślił „notatkę z 2023, że futro pachnie słońcem”, której nie było. Teraz pośrednik sam szuka w notatkach i dokleja uczciwy wynik albo informację, że nic nie ma.

Zakończenie: wnioski — dane ważniejsze od ustawień; sprawdzaj, czego model naprawdę się uczy; nie ufaj testowi, który ocenia się sam. Zostaw link do wpis-cnota-maszyny.html.

Nie zmieniaj innych plików poza: wpis-bielik-v1-v5.html, w index.html TYLKO tytuł i opis karty tego wpisu, w llms.txt TYLKO tytuł tego linku. Po polsku, liczby cyframi.

Na koniec uruchom `~/bin/site-lint /home/syriusm/Projekty/syriusm-blog`, popraw każdy ERROR i wklej dosłownie wynik.
