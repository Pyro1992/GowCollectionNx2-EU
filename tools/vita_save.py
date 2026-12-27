#!/usr/bin/env python3
"""vita_save.py <GOW1 or GOW2 folder, decrypted> <switch/gow-nx-sw2 folder>: a PS Vita save for the port.

The save has to be copied off the console decrypted (ICON0.PNG opens as a picture then). A save already in the port's folder is
not replaced. Vita saves are only known to work with the version of the game they were made with."""
import os
import shutil
import struct
import sys
import time


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    src, port = sys.argv[1].rstrip('/\\'), sys.argv[2]
    name = os.path.basename(src).upper()
    if name not in ('GOW1', 'GOW2'):
        sys.exit('the first folder has to be GOW1 or GOW2')
    with open(os.path.join(src, 'ICON0.PNG'), 'rb') as f:
        if f.read(4) != b'\x89PNG':
            sys.exit('this save is still encrypted: copy it from the PS Vita decrypted')
    dst = os.path.join(port, name.lower(), 'data', 'savedata0')
    if os.path.exists(os.path.join(dst, name)):
        sys.exit(os.path.join(dst, name) + ' is already there: move it away first')
    shutil.copytree(src, os.path.join(dst, name))
    files = os.listdir(src)
    total = sum(os.path.getsize(os.path.join(src, f)) for f in files)
    t = time.localtime(max(os.path.getmtime(os.path.join(src, f)) for f in files if f.upper().startswith('DATA')))
    # SceAppUtilSaveDataSlotParam: the game asks for slot 0 before it loads
    slot = bytearray(0x34C)
    slot[4:14] = b'God of War'
    struct.pack_into('<I', slot, 0x308, (total + 1023) // 1024)
    struct.pack_into('<6H', slot, 0x30C, t.tm_year, t.tm_mon, t.tm_mday, t.tm_hour, t.tm_min, t.tm_sec)
    os.makedirs(os.path.join(dst, 'sce_sys'), exist_ok=True)
    with open(os.path.join(dst, 'sce_sys', 'vitart_slot_0.bin'), 'wb') as f:
        f.write(slot)
    print(name, 'copied to', dst)


main()
