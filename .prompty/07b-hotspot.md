W /home/syriusm/Projekty/syriusm-blog dodaj JEDEN wpis wzorowany DOKŁADNIE na wpis-efuse-rtl8188eus.html (ten sam <head> z CSP, header, menu, stopka, klasy CSS — nie wymyślaj nowych klas):

wpis-hotspot-ar9271.html — „Hotspot na balkon z „martwej” karty AR9271”, data 2026-10-23. Fakty (używaj TYLKO tych): karta USB Wi-Fi z układem AR9271 uchodziła za martwą, okazała się sprawna. Działa jako punkt dostępowy wlan_ap na kanale 6, szyfrowanie WPA3-SAE, zmierzone 31 Mb/s. Zapasowa karta to RTL8188EUS (sterownik 8188eu). Reguły zapory w skrypcie hotspot-ufw.sh. Po co: internet na balkonie dla żony.

JSON-LD BlogPosting (headline, datePublished), co najmniej 3 akapity, po polsku, liczby cyframi.

Potem w index.html dodaj kartę wpisu NA KOŃCU listy wpisów, a w llms.txt dopisz link.

Na koniec uruchom `~/bin/site-lint /home/syriusm/Projekty/syriusm-blog`, popraw każdy ERROR i wklej dosłownie wynik.
