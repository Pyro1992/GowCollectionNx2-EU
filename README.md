# God of War Collection for Nintendo Switch 2: European version

Play **God of War I and II** natively on a Switch 2 running kaiHEN, from your own **European** copy of the PlayStation Vita collection (`PCSF00438`), with its official **German**, French, Spanish, Italian, Russian or English texts and voices.

This is a fork of [Hope Goblin's port](https://github.com/Hope-Goblin/GowCollectionNx2), which is made for the American version. If you have the American version, use the original.

> [!IMPORTANT]
> The release holds the port's programs and a tool that makes the remaining files from **your own copy** of the game. It holds no game files and no keys, and nothing here explains how to decrypt a game.

| ![God of War](docs/menu1.jpg) | ![God of War II](docs/menu2.jpg) |
|---|---|

## What is different from the original

- Made for the European game. The language follows the console, or your choice in the options.
- The start screen is available in German as well.
- TV output at 1440p, or 4K (experimental), while docked. The console's own screen always gets 1080p.
- FSR 1.0 upscaling with sharpening.
- Everything lives in one folder on the SD card, `switch/gow-nx-sw2`.
- A small tool that brings a PS Vita save over.

First test on a console: the game starts, recognises a PS Vita save and runs at a stable 60 frames per second with the default settings. 1440p and 4K output are still largely untested.

## Which game you need

| | Supported version |
|---|---|
| Game | God of War Collection, PlayStation Vita |
| Region | Europe |
| Title ID | `PCSF00438` |
| Version | 1.00 |
| Content ID | `EP9000-PCSF00438_00-GOWCEU060100SHIP` |

## Getting it ready

You need [Docker](https://www.docker.com/products/docker-desktop/), some 25 GB of disk and your game, already decrypted, in a folder like this:

```
your-game/
  PCSF00438/        the installed game, decrypted (exec/, sce_sys/, System.psarc ...)
  elf/              its programs as plain ELF files: gow1.elf gow2.elf libc.elf libfios2.elf
```

1. Download `GowCollectionNx2-EU.zip` from the [releases](https://github.com/Pyro1992/GowCollectionNx2-EU/releases) and extract it on your PC.
2. **Windows:** start Docker Desktop, then drag `your-game` onto `make-game-files.bat`. **Linux:** run `bash make-game-files.sh /path/to/your-game`.
3. Wait for it to finish. The first run also prepares the tools and can take an hour or more. The result is in `dist/`.

It stops at once if the programs are not exactly the supported ones.

To build the port's programs yourself as well, clone this repository and run `./build.sh /path/to/your-game`. The details are in [docs/BUILDING.md](docs/BUILDING.md).

## Installing

1. Copy the folder `switch` from `dist/` to the root of your SD card (about 4 GB).
2. **Hold R** while starting an installed game to open the Homebrew Menu. From the album there is not enough memory.
3. Open `gow-nx-sw2` and start **GodOfWar1** or **GodOfWar2**.

Do not share `dist/` or `work/`: they hold your copy of the game.

## Bringing a PS Vita save over

1. On the PS Vita, copy the folders `GOW1` and `GOW2` out of the save **decrypted**, for example with VitaShell's *Open decrypted*. If `ICON0.PNG` opens as a picture on your PC, it worked.
2. Run this for each game, before copying the folder to the SD card:

```
python3 tools/vita_save.py /path/to/GOW2 dist/switch/gow-nx-sw2
```

Keep a backup of your saves.

## Options

**TV output** and **FSR** are on the start screen and count from the next start of the game. Resolution, frame rate, edge smoothing and the FPS counter can also be changed in the game's own Options menu.

- *Resolution* is how finely the game draws. *TV output* is what the television receives.
- For 4K, set TV output to 4K and leave the resolution on Auto first.

## Something went wrong?

Open an issue with `log.txt`, `boot.txt` and, if it is there, `crash.txt` from `switch/gow-nx-sw2/gow1/` or `gow2/`. Please never attach game files.

## Thanks

- **[Hope Goblin](https://github.com/Hope-Goblin/GowCollectionNx2)**, for the Switch 2 port this is built on.
- **Guto Recomp**, for the first Switch port ([gow-collection-nx](https://github.com/gerisson1996/gow-collection-nx)) and its renderer.
- **luisxl15**, for the vitaRT runtime and the [PC](https://github.com/luisxl15/GOD-OF-WAR-HD-COLLECTION) and [Android](https://github.com/luisxl15/GOD-OF-WAR-HD-COLLECTION-ANDROID-PORT) ports.
- **sp00nznet** and **soyjxck**, for [vitarecomp](https://github.com/soyjxck/vitarecomp).
- **ouncebrew**, **fincs**, **devkitPro** and the kaiHEN developers.
- **AMD**, for FidelityFX Super Resolution 1.0.

The code here is under the [MIT licence](LICENSE). [Third-party software](THIRD_PARTY_NOTICES.md) has its own terms.

*God of War was made by Santa Monica Studio, and the HD Collection by Bluepoint Games and Sanzaru Games. The names belong to Sony Interactive Entertainment. This is a fan project with no ties to any of them.*

Created with help from AI (Claude) to speed up development.
