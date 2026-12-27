#!/bin/bash
# game.sh: is everything of the game there, and is it the version this port was made for?
. "$(dirname "$0")/env.sh"
say "Your copy of the game"
bad=0
for f in exec/gow1_psp2_SCEE.psarc exec/gow2_psp2_SCEE.psarc System.psarc sce_sys/param.sfo; do [ -f "$GAME/PCSF00438/$f" ] || { echo "missing: PCSF00438/$f"; bad=1; }; done
for f in gow1 gow2 libc libfios2; do [ -f "$GAME/elf/$f.elf" ] || { echo "missing: elf/$f.elf"; bad=1; }; done
[ $bad = 0 ] || die "see docs/BUILDING.md, 'What you need'"
(cd "$GAME/elf" && sha256sum -c "$PORT/tools/elf.sha256") || die "another version of the game: this port only knows God of War Collection PCSF00438 (EU)"
