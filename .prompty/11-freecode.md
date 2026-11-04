W /home/syriusm/Projekty/syriusm-blog dodaj JEDEN wpis wzorowany DOKŁADNIE na wpis-git-push.html (ten sam <head> z CSP, header, menu, stopka, klasy CSS — nie wymyślaj nowych klas):

wpis-freecode.html — „freecode: opencode tylko na lokalnych modelach”, data 2026-11-04. Fakty (używaj TYLKO tych, nie dodawaj liczb, nazw narzędzi ani wyników, których tu nie ma):
- freecode to opencode zablokowany na lokalne modele (llama.cpp, bez chmury i bez abonamentu). Przy pierwszym starcie ma konfigurator, a przed każdym startem sprawdza konfigurację.
- Kod jest publiczny: https://github.com/SyriusM/opencode-config (licencja w pliku LICENSE). bootstrap.sh jedną komendą wykrywa kartę, VRAM i sterownik, potem instaluje llama.cpp, dobrany model, opencode i wtyczki.
- Działa na RTX 3080 (10 GB VRAM). Qwen3.6-35B-A3B robi ~80–110 tok/s przy kontekście 128k, bo eksperci MoE siedzą w RAM.
- Wtyczki łapią typowe błędy małych modeli: poprawiają źle podane wywołania narzędzi, zanim ruszą (tool-input-fix), przerywają pętle identycznych nieudanych wywołań, wykrywają zmyślony „wynik” bez wywołania narzędzia (no-call-guard), usuwają wywołania wpisane tekstem (fake-call-scrub), blokują groźne i wychodzące komendy jak rm -rf ~, curl | bash, git push (danger-guard). Po edycji same uruchamiają sprawdzenie strony (site-lint-hook) i testy Pythona (test-run-hook), a błędy wracają do modelu.
- Wtyczka power-cost pokazuje w pasku bocznym prąd i koszt pracy karty, a od 2026-11-04 także bieżącą prędkość modelu w tokenach na sekundę.
- Wszystko sprawdzam treningiem bez nadzoru: zestaw zadań z automatycznym sprawdzaniem. W nocnym teście Qwen 35B zaliczył 97% zadań, a mniejszy 9B 78%; 9B zmyślał wyniki bez uruchamiania narzędzi.
- Wniosek: siłą lokalnego zestawu nie jest sam model, tylko rama wokół niego, czyli wtyczki, testy i sprawdzanie skryptem zamiast wierzenia modelowi na słowo.

Na końcu dodaj akapit z linkiem do wpis-git-push.html (tam jest więcej o danger-guard) i do wpis-9b-35b.html.

JSON-LD BlogPosting (headline, datePublished), co najmniej 4 akapity, po polsku, liczby zapisuj cyframi, link do GitHuba z rel="noopener" i target="_blank".

Potem w index.html dodaj kartę tego wpisu NA KOŃCU listy wpisów (ten sam układ co inne karty; NIE zmieniaj istniejących kart), w llms.txt dopisz link, a w feed.xml dodaj <item> wzorowany na istniejących.

Na koniec uruchom `~/bin/site-lint /home/syriusm/Projekty/syriusm-blog`, popraw każdy ERROR i wklej dosłownie wynik.
