#!/bin/bash
# release.sh: dist-release/, what goes on the Releases page: the port's programs with the game-file maker. Refuses
# if anything of the game would be in it. Run it after a full build: ./build.sh your-game release
. "$(dirname "$0")/env.sh"
say "Release"
bash "$PORT/tools/clean_check.sh"
gcc -O2 "$PORT/tools/leftovers.c" -o "$W/leftovers"
for n in 1 2; do
    echo "GodOfWar$n.nro against the game:"
    "${PRE}objcopy" -O binary "$W/gow$n.strip.elf" "$W/gow$n.flat"
    "$W/leftovers" "$W/gow$n.flat" "$GAME"/elf/{gow$n,libc,libfios2}.elf || die "GodOfWar$n.nro holds something of the game: not a release"
done
R=$PORT/dist-release; rm -rf "$R"; T=$(mktemp -d); N=GowCollectionNx2-EU; mkdir -p "$R" "$T/$N"
(cd "$PORT" && find . -type f -not -path './.git/*' -not -path './work/*' -not -path './dist*/*' -not -path './game/*' -not -path './port/*' -print0 | tar cf - --null -T -) | tar xf - -C "$T/$N"
mkdir "$T/$N/port"; cp "$W"/GodOfWar{1,2}.nro "$T/$N/port/"
python3 - "$T" "$N" "$R" <<'P'
import os,sys,zipfile
t,n,r=sys.argv[1:]
with zipfile.ZipFile(f'{r}/{n}.zip','w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
    for d,_,fs in sorted(os.walk(f'{t}/{n}')):
        for f in sorted(fs): p=os.path.join(d,f); z.write(p,os.path.relpath(p,t))
P
(cd "$R" && sha256sum *.zip | tee SHA256SUMS.txt)
