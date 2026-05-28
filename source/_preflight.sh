#!/usr/bin/env bash
# Pre-flight checks per PRD §32.4 + §35

set -e
cd "$(dirname "$0")"

echo "Checking em-dashes (U+2014)..."
if grep -rl $'\xe2\x80\x94' --include="*.html" --include="*.css" --include="*.js" .; then
  echo "FAIL: em-dashes found"
  exit 1
fi
echo "OK"

echo "Checking company identity leaks..."
for term in 'Anthropic' 'Claude' 'OpenAI' 'GPT'; do
  if grep -ril "$term" --include="*.html" --include="*.css" --include="*.js" .; then
    echo "FAIL: '$term' found"
    exit 1
  fi
done
echo "OK"

echo "Counting screens..."
echo "  shared: $(ls login.html mfa.html index.html 2>/dev/null | wc -l) / 3"
echo "  tk:  $(ls tk/tk-*.html | wc -l) / 17"
echo "  ps:  $(ls ps/ps-*.html | wc -l) / 16"
echo "  alp: $(ls alp/alp-*.html | wc -l) / 16"

echo "All pre-flight checks passed."
