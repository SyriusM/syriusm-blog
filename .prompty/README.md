# Zlecenia dla Qwena (uruchamiasz sam)
Jedno zlecenie = jeden mały krok. Kolejność według numeru.
Kolejność: 04a→04d (wpisy, po jednym), 05-index (spis na stronie głównej), potem 06a→06d (wygląd).
Uruchom (w katalogu bloga):
  FREECODE_STANDALONE=1 timeout 1800 ~/bin/opencode run --agent coder -m vllm-local/Qwen/Qwen3.6-35B-A3B "$(cat .prompty/04a.md)"
Do kroków z wyglądem lepszy agent z obrazami: --agent vision_coder -m llama-qwen36v/Qwen/Qwen3.6-35B-A3B-vision
Po każdym kroku: git diff (przeczytaj), ~/bin/site-lint . , dopiero potem git commit.
Złe? git checkout -- style.css i uruchom jeszcze raz.
Wisi? Gdy kilka minut brak zmian w git status, sprawdź nvidia-smi. Karta 0% = przerwij (ctrl+c) i uruchom jeszcze raz.
- Gdy w logu jest „ConnectionRefused”: inny model zajął kartę (np. Bonsai, trening AFK). Uruchom krok jeszcze raz, najlepiej z `--agent coder -m vllm-local/Qwen/Qwen3.6-35B-A3B`.
