W katalogu /home/syriusm/Projekty/syriusm-blog jest gotowy blog (index.html, wpis.html, style.css). Dodaj dwa nowe wpisy wzorowane DOKŁADNIE na wpis.html (ten sam <head> z CSP, header, menu, stopka, klasy CSS — nie wymyślaj nowych klas):

1. wpis-9b-35b.html — „9B kontra 35B na 10 GB VRAM — kto zmyśla wyniki”, data 2026-10-20. Fakty (używaj tylko tych): noc testów AFK, Qwen3.5-9B zaliczył 78% zadań, Qwen3.6-35B-A3B 97%. 9B podawał wyniki komend, których nie uruchomił (zero wywołań narzędzi, zmyślony wynik). 35B to MoE: eksperci w RAM (--cpu-moe), cache ekspertów na GPU, ~90-120 tok/s na RTX 3080. Wniosek: ciężkie role (coder, reviewer) dostał 35B; wyniki modelu sprawdzaj skryptem, nie jego słowami.
2. wpis-git-push.html — „Strażnik, który nie pozwala modelowi zrobić git push”, data 2026-10-23. Fakty: wtyczka opencode danger-guard przed wykonaniem komendy shell blokuje groźne i wychodzące komendy (rm -rf ~, dd/mkfs na dysk, curl|bash, git push, git reset --hard, wysyłka pliku przez curl/scp na obcy host) i każe modelowi podać komendę do uruchomienia ręcznie. Czyta też treść skryptu uruchamianego z komendy (bash x.sh), jeden poziom. Test: 105 przypadków OK; w historii 18 922 komend zablokowało 2, obie słusznie. Test na żywo: model nie obchodził blokady. Ograniczenie: to ochrona przed przypadkiem, nie przed celowym obejściem. Dodaj jeden blok <pre><code> z przykładową zablokowaną komendą.

Każdy wpis: JSON-LD BlogPosting (headline, datePublished), co najmniej 3 akapity, po polsku, bez zmyślonych liczb.

Potem w index.html zamień dwa wpisy z href="#" (CSP i site-lint) na te dwa nowe (tytuł, <time datetime>, krótki opis, link). W llms.txt dopisz linki do nowych wpisów.

Na koniec uruchom `~/bin/site-lint /home/syriusm/Projekty/syriusm-blog` i popraw każdy ERROR, aż wyjdzie czysto; wklej dosłownie wynik.
