#!/bin/bash
# Run prompts 07a,07b with Qwen 35B and Gemma 26B in separate worktrees, sequentially.
cd /home/syriusm/Projekty/syriusm-blog
for m in qwen gemma; do
  wt=/tmp/blog-$m
  git worktree add -f $wt HEAD >/dev/null 2>&1 || true
  if [ $m = qwen ]; then args="--agent coder -m vllm-local/Qwen/Qwen3.6-35B-A3B#creative"; port=8085
  else args="--agent gemma_coder -m llama-gemma4/gemma4-26b#creative"; port=8095; fi
  for p in 10-bielik-wiecej; do
    prompt=$(sed "s#/home/syriusm/Projekty/syriusm-blog#$wt#g" .prompty/$p.md)
    until curl -sf -m5 localhost:$port/health >/dev/null; do sleep 5; done
    start=$(date +%s)
    (cd $wt && FREECODE_STANDALONE=1 timeout 1800 ~/bin/opencode run $args "$prompt") > /tmp/blog-$m-$p.log 2>&1
    echo "$m $p exit=$? secs=$(( $(date +%s)-start ))" >> /tmp/blog-compare.tsv
  done
done
