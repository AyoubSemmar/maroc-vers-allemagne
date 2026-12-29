#!/bin/bash
# bash scripts/content/course/plan/save-part.sh <loc> <part 1-5>   checks and commits one translated part of B1
C=scripts/content/course/plan; D=lib/german-data/deep; L=$1
I=$(grep "^- $2: " $C/B1-PARTS.md | grep -o "b1-[0-9][0-9]")
node $C/check-lesson.mjs --loc=$L $I | tail -1 | tee "/tmp/sp-$L" | grep -q "no errors" || exit 1
F=""; for i in $I; do F="$F $D/$i.$L.json"; done
git -c core.safecrlf=false add $F $C/terms-$L.md && git -c core.safecrlf=false commit -qm "course: part $2 of B1, $L

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" 2>/dev/null; git log --oneline -1
