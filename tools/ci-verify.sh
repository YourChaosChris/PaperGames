#!/usr/bin/env bash
# ci-verify.sh DIR - last job of .github/workflows/tests.yml.
# DIR holds result-<part>.txt of the parts 0..PARTS (lines "idx file exitcode
# seconds", written by tests/run-all.sh with PART and RESULT_FILE). Prints
# "ALL CHECKS PASS" only if every part is there and every test of the list ran
# exactly once and passed.
set -uo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
LIST="${TEST_LIST:-$ROOT/tests/test-list.txt}"
PARTS="${PARTS:?PARTS fehlt}"
DIR="${1:?Aufruf: ci-verify.sh ORDNER}"
bad=0
s=0
while [ "$s" -le "$PARTS" ]; do
  [ -s "$DIR/result-$s.txt" ] || { echo "FEHLER: Teil $s fehlt oder ist leer"; bad=1; }
  s=$((s + 1))
done
grep -v '^[[:space:]]*#' "$LIST" | grep -v '^[[:space:]]*$' |
  awk -v dir="$DIR" -v parts="$PARTS" '
    { n++; name[n] = $2 }
    END {
      for (s = 0; s <= parts; s++) {
        f = dir "/result-" s ".txt"
        while ((getline line < f) > 0) {
          split(line, a, " ")
          if (!(a[1] in name) || name[a[1]] != a[2]) { print "FEHLER: unbekannter Eintrag: " line; bad = 1; continue }
          count[a[1]]++
          if (a[3] != "0") { print "FEHLER: " a[2] " (Test " a[1] ", Teil " s ") endete mit Code " a[3]; bad = 1 }
          printf "%5d s  Teil %-2d  %s\n", a[4], s, a[2]
        }
        close(f)
      }
      for (i = 1; i <= n; i++) if (count[i] != 1) { print "FEHLER: " name[i] " (Test " i ") lief " count[i] + 0 " mal"; bad = 1 }
      print n " Tests in der Liste"
      exit bad
    }' || bad=1
if [ "$bad" -eq 0 ]; then
  echo "ALL CHECKS PASS"
else
  echo "SOME CHECKS FAILED - see above"
fi
exit "$bad"
