Zadanie: dokończ grafikę `logo.svg` w duchu WingMakers. Pracujesz TYLKO w pliku `/home/syriusm/Projekty/syriusm-blog/logo.svg`.

Stan teraz: postać humanoidalna (miedziany #d4754a), na piersi koncentryczne owale (#311b92) i kremowa gwiazda, nad głową podwójna błękitna obręcz (#4dd0e1), promień światła w górę, kilka gwiazd. Tło przezroczyste (strona ma granat #12234a). viewBox="510 -5 180 380".

Co dodać (styl WingMakers: mistyczny, geometryczny, symboliczny, płaskie kolory, bez gradientów fotograficznych):
1. Delikatną świetlną aurę wokół postaci (cienkie linie lub elipsy #4dd0e1 albo #f0ead6 z opacity 0.3–0.5).
2. Kilka prostych glifów/symboli geometrycznych po bokach postaci (kreski, łuki, kropki — w stylu starożytnego pisma, wymyślone, nie kopiowane).
3. Linie energii od gwiazdy na piersi na zewnątrz (2–4 promienie).
4. Opcjonalnie geometryczną podstawę pod stopami (np. półkole lub siatka).
Postać, obręcz i gwiazda MAJĄ ZOSTAĆ jak są. Używaj tylko kolorów: #d4754a, #4dd0e1, #311b92, #f0ead6. Nie dodawaj prostokąta tła. Możesz poszerzyć viewBox, jeśli potrzeba miejsca (zachowaj proporcję pionową).

Pętla pracy:
1. `cp logo.svg logo.svg.bak-pre08` (tylko raz, na początku).
2. Edytuj logo.svg.
3. `~/bin/render-preview /home/syriusm/Projekty/syriusm-blog/logo.svg` → przeczytaj PNG, oceń, popraw. Max 4 rundy.
4. Na koniec usuń wygenerowany PNG i uruchom `~/bin/site-lint /home/syriusm/Projekty/syriusm-blog` — oczekiwany wynik: `0 error(s)`.

Nie ruszaj innych plików. Nie rób commita. Na koniec napisz krótko, co dodałeś.
