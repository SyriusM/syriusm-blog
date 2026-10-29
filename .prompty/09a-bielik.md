W /home/syriusm/Projekty/syriusm-blog dodaj JEDEN wpis wzorowany DOKŁADNIE na wpis-efuse-rtl8188eus.html (ten sam <head> z CSP, header, menu, stopka, klasy CSS — nie wymyślaj nowych klas):

wpis-bielik-v1-v5.html — „Własny model na bazie Bielika: wersje v1→v5”, data 2026-05-26. Fakty (używaj TYLKO tych, nie dodawaj liczb, nazw narzędzi, parametrów treningu ani wyników testów): między 23 a 26 maja 2026 wytrenowałem własny model językowy na bazie polskiego Bielika, nazwany Bielik-mateusz, w pięciu wersjach v1→v5. Cała droga sam: zbieranie danych, trening, konwersja do GGUF, uruchomienie w Ollamie. Wersja v3 zachowywała się dziwnie; przyczyna była w danych, nie w ustawieniach: około 40% przykładów nie miało odpowiedzi, więc model uczył się, że można nie odpowiedzieć. Naprawiłem dane. Wniosek: model uczy się z przykładów, więc najpierw sprawdzaj dane.

Na końcu dodaj akapit z linkiem do wpis-cnota-maszyny.html (tam ta historia jest jedną z lekcji).

JSON-LD BlogPosting (headline, datePublished), co najmniej 3 akapity, po polsku, liczby zapisuj cyframi.

Potem w index.html dodaj kartę tego wpisu NA KOŃCU listy wpisów (ten sam układ co inne karty; NIE zmieniaj istniejących kart), a w llms.txt dopisz link.

Na koniec uruchom `~/bin/site-lint /home/syriusm/Projekty/syriusm-blog`, popraw każdy ERROR i wklej dosłownie wynik.
