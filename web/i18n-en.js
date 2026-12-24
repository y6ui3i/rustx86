// 画面の文言の英語。**鍵はコードに書いてある日本語そのもの** (i18n.js の冒頭を参照)。
//
// 文言を足したら、ここに同じ日本語を鍵にして英語を足す。足し忘れは
// `node --test tools/webtest/i18n.test.mjs` が教えてくれる。
//
// - `EN`          固定の文と、`{0}` `{1}` … に値を差す文
// - `EN_HTML`     HTML の `data-i18n="名前"` の中身 (リンクや強調を挟む段落)
// - `EN_MACHINES` 機械・ルートFS・ISO の一覧 (machines.js) の、画面に出る項目

export const EN = {
  // ---- ページの骨組み (index.html) ----
  'rustx86 — ブラウザで動くx86エミュレータ': 'rustx86 — an x86 emulator that runs in the browser',
  'ブラウザの中の1台のPC': 'A PC in your browser',
  'rustx86 — ブラウザの中の1台のPC': 'rustx86 — a PC in your browser',
  'Rustで書いたx86エミュレータです。実物のOSに手を加えず そのまま実行します。フロッピーのOSも現代のLinuxも、同じ1台で起動します。':
    'An x86 emulator written in Rust. It runs real operating systems as they are, with no changes. An OS on a floppy and a modern Linux both boot on the same machine.',
  '使い方': 'How to use',
  '見た目': 'Appearance',
  '見た目: システムに従う': 'Appearance: follow the system',
  '見た目: 暗く': 'Appearance: dark',
  '見た目: 明るく': 'Appearance: light',
  '読み込み中…': 'Loading…',

  // ---- 左の列 ----
  'マシン': 'Machine',
  'マシンを選んでください': 'Choose a machine',
  'OSライブラリ': 'OS library',
  'メディア': 'Media',
  'デバイス': 'Devices',
  'ディスク': 'Disk',
  'コンソール': 'Console',
  'システム情報': 'System',
  'アーキテクチャ': 'Architecture',
  'メモリ': 'Memory',
  '起動イメージ': 'Boot image',
  'JIS 配列': 'JIS layout',
  'US 配列': 'US layout',
  'シリアル (ttyS0)': 'Serial (ttyS0)',
  'i386 (プロテクトモード)': 'i386 (protected mode)',
  'i386 (リアルモード)': 'i386 (real mode)',
  '動く': 'works',
  '途中まで': 'partly',
  'これから': 'planned',

  // ---- 操作の列 ----
  '電源': 'Power',
  '電源を切る': 'Power off',
  '電源を入れる': 'Power on',
  '再起動': 'Reboot',
  '一時停止': 'Pause',
  '再開': 'Resume',
  'スナップショット書出': 'Save snapshot',
  'スナップショット復元': 'Load snapshot',
  'ログを保存': 'Save log',
  'デバッガ': 'Debugger',
  '未接続': 'Not connected',
  '設定…': 'Settings…',
  '配列': 'Layout',
  'ルートFS': 'Root FS',
  '自動': 'Auto',
  'JIT (F1d wasm) — on/offで実行結果は1bitも変わらない':
    'JIT (F1d wasm) — turning it on or off does not change the result by a single bit',
  'マスター音量 (OPL2 の音楽と PC スピーカー)': 'Master volume (OPL2 music and the PC speaker)',
  '— (CD から起動)': '— (boot from CD)',
  '— (空)': '— (empty)',
  '{0} (URL 指定)': '{0} (from the URL)',
  'web/ に置いた ISO (説明は無し)。El Torito なら CD から起動できる':
    'An ISO placed in web/ (no description). If it is El Torito, it can boot from CD',
  'URL の ?cd= で指された ISO。web/ に置いてあれば挿せる':
    'The ISO named by ?cd= in the URL. It can be inserted if it is in web/',
  '「—」= CD-ROM から起動する (El Torito、BIOS 経由)': '"—" = boot from the CD-ROM (El Torito, through the BIOS)',
  'CD-ROM ドライブ (ATAPI)。ルートFSが「—」なら CD から起動、あればカーネル起動して /mnt/cdrom に掛かる':
    'CD-ROM drive (ATAPI). With root FS "—" the machine boots from the CD; with a root FS the kernel boots and the CD is mounted at /mnt/cdrom',
  'initramfsの展開後の大きさから決める (足りないと中身が黙って欠ける)':
    'Decided from the unpacked size of the initramfs (with too little, files go missing silently)',
  '{0}MB を明示する': 'Use {0} MB',
  'ルートFS/ISO/RAMの変更は次の電源ONから効きます': 'Changes to root FS, ISO and RAM take effect at the next power-on',

  // ---- 状態 ----
  '停止中': 'Stopped',
  '電源オフ': 'Power off',
  '起動中': 'Booting',
  'アイドル': 'Idle',
  '一時停止中{0}': 'Paused{0}',
  '実行中{0}': 'Running{0}',
  '（{0}起動）': ' (booted from {0})',
  '起動元：{0}': 'Booted from: {0}',
  '起動元：ライブラリ': 'Booted from: library',
  'ライブラリ': 'library',
  'イメージ': 'image',
  '状態復元': 'snapshot',
  '起動 {0}s': 'boot {0}s',
  '履歴 0 行': 'history 0 lines',
  '履歴 {0} 行': 'history {0} lines',
  '▲ {0} 行前': '▲ {0} lines back',
  '▲ {0}行前  (キーを打つと最新へ)': '▲ {0} lines back  (type a key to return to the latest)',
  '電源ONからシェルまで (ISO はプロンプトが出た瞬間、他はバナー)':
    'From power-on to the shell (for an ISO, the moment the prompt appears; otherwise the banner)',
  'まだシェルに着いていない': 'The shell has not come up yet',

  // ---- 起動と停止 ----
  '{0} を起動中… 画面をクリックするとキー入力できます': 'Booting {0}… Click the screen to type',
  '起動中… 画面をクリックするとキー入力できます': 'Booting… Click the screen to type',
  '起動できない: {0}': 'Cannot boot: {0}',
  'デバッガが止めた: {0}': 'Stopped by the debugger: {0}',
  '自動で進めています ({0}/{1})…': 'Stepping through the boot automatically ({0}/{1})…',
  '自動起動が終わりました。画面をクリックすると打てます': 'The automatic boot has finished. Click the screen to type',
  '電源を切りました。もう一度押すと同じイメージで立ち上がります':
    'Powered off. Press again to start the same image',
  '電源を切りました — ルートFSを選び直して、電源でまた起動できます':
    'Powered off — choose a root FS and press Power to boot again',
  '電源OFF — ルートFSとRAMを選んで「電源」で起動': 'Power is off — choose a root FS and RAM, then press Power to boot',
  'OSライブラリから選ぶか、イメージをドロップ /「イメージを開く…」で起動してください':
    'Choose from the OS library, or drop an image / use "Open image…" to boot',
  '{0} を取得中…': 'Fetching {0}…',
  '{0} のハードディスク像を取得中…': 'Fetching the hard disk image for {0}…',
  '{0} が見つからない ({1})。イメージをここにドロップしてください': '{0} was not found ({1}). Drop an image here',
  '{0} を取り寄せています…': 'Fetching {0}…',
  '{0} が読めない: {1}': 'Cannot read {0}: {1}',
  'WASMの読み込みに失敗: {0}': 'Failed to load the WASM: {0}',
  'エラー: {0}': 'Error: {0}',
  '未実装の命令 {0} で停止 ({1})': 'stopped at unimplemented instruction {0} ({1})',
  '停止: {0} — 画面は倒れた瞬間のまま': 'Stopped: {0} — the screen is left as it was when the machine fell over',

  // ---- Linux の機械 (linux-machine.js) ----
  'カーネル': 'kernel',
  'カーネル (vmlinux)': 'kernel (vmlinux)',
  'カーネル (bzImage)': 'kernel (bzImage)',
  '既定はbzImage': 'the default is bzImage',
  '{0} を読み込み中… {1}%': 'Loading {0}… {1}%',
  '{0} を読み込み中… {1}MB': 'Loading {0}… {1} MB',
  '{0} を読み込み中…': 'Loading {0}…',
  '{0} が読めない: {1} (tools/images/sh/fetch-images.sh tinycore で web/ に置く)':
    'Cannot read {0}: {1} (put it in web/ with tools/images/sh/fetch-images.sh tinycore)',
  '{0} から起動します (CD、BIOS 経由)': 'Booting from {0} (CD, through the BIOS)',
  '{0} を起動します': 'Booting {0}',
  'カーネルを展開中… (ホスト側でやる — ゲストにやらせると起動の55%を食う)':
    'Unpacking the kernel… (done on the host — left to the guest, it takes 55% of the boot)',
  'イメージが読めない: {0}。': 'Cannot read the image: {0}. ',
  'tools/images/sh/fetch-images.sh linux と make-mini-initramfs.sh で作り、web/ に置く':
    'Build it with tools/images/sh/fetch-images.sh linux and make-mini-initramfs.sh, and put it in web/',
  '{0} が無い (tools/images/sh/make-gcc-disk.sh で作って web/ に置く)。ディスク無しで起動します':
    '{0} is missing (build it with tools/images/sh/make-gcc-disk.sh and put it in web/). Booting without a disk',
  '起動済みの機械を復元中…': 'Restoring an already booted machine…',
  'ワーカーを起動し、CD から起動中… (isolinux → Linux、シェルまで 1〜2 分)':
    'Starting the worker and booting from CD… (isolinux → Linux; 1 to 2 minutes to the shell)',
  'ワーカーを起動し、カーネルを展開中… (シェルまで1〜2分)':
    'Starting the worker and unpacking the kernel… (1 to 2 minutes to the shell)',
  '起動済みの状態から再開した。画面をクリックするとキー入力できます':
    'Resumed from an already booted state. Click the screen to type',
  'この控えは CD-ROM を待っています — ツールバーの CD-ROM に同じ ISO を選んでから復元し直してください (今のままでは未読のファイルが Input/output error になります)':
    'This snapshot expects a CD-ROM — choose the same ISO under CD-ROM in the toolbar, then load it again (as it is, files not read yet will fail with Input/output error)',
  'スナップショットの状態に戻した': 'Restored the snapshot',

  // ---- スナップショットとイメージ ----
  'スナップショットを書き出した ({0} KB)': 'Snapshot saved ({0} KB)',
  '書き出せない: {0}': 'Cannot save: {0}',
  '{0} の状態に戻した ({1})': 'Restored the state in {0} ({1})',
  '復元できない: {0}': 'Cannot restore: {0}',
  '先に同じディスクイメージを起動してください (VGA機のスナップショット)':
    'Boot the same disk image first (this is a snapshot of a VGA machine)',
  '動いている機械にはイメージを入れられません。左の「イメージを開く…」から差し替えてください':
    'An image cannot be inserted into a running machine. Use "Open image…" on the left to replace it',
  '{0} は起動できる形に見えません ': '{0} does not look bootable ',
  '(ブートセクタの印 0x55AA も ISO 9660 の印 CD001 も無く、Linuxカーネルでもスナップショットでもない)':
    '(it has neither the boot sector mark 0x55AA nor the ISO 9660 mark CD001, and it is neither a Linux kernel nor a snapshot)',
  'rustx86 のスナップショットではない': 'not a rustx86 snapshot',
  '知らない版のスナップショット: v{0}': 'unknown snapshot version: v{0}',
  'イメージを開く…': 'Open image…',
  ' 取得先: ': ' Source: ',
  ' ({0} としてこのページと同じ場所に置く)': ' (place it next to this page as {0})',

  // ---- コピーと貼り付け ----
  'コピー': 'Copy',
  'ペースト': 'Paste',
  'コピーするところをドラッグで選んでください': 'Drag to select what to copy',
  '選んだ {0} 文字をコピーしました': 'Copied the {0} selected characters',
  'コピーできませんでした (ブラウザに拒否されました)': 'Could not copy (the browser refused)',
  'クリップボードを読めませんでした (ブラウザに拒否されました)': 'Could not read the clipboard (the browser refused)',
  '貼り付けました': 'Pasted',
  '貼り付け中… 残り {0} 文字': 'Pasting… {0} characters left',
  '貼り付けを止めました (残り {0} 文字は捨てました)': 'Paste stopped (the remaining {0} characters were dropped)',

  // ---- ネットワーク ----
  'ネットワーク': 'Network',
  '接続先 (ws:// または wss://)': 'Endpoint (ws:// or wss://)',
  'トークン (デーモンに -token を付けていなければ空)': 'Token (leave empty unless the daemon runs with -token)',
  '閉じる': 'Close',
  '接続中…': 'Connecting…',
  'リンク無し': 'No link',
  '{0} に繋がっています': 'Connected to {0}',
  ' (この機械はNIC無しで起動しています。「再起動」で挿さります)':
    ' (this machine booted without a NIC. "Reboot" inserts it)',
  'URLの ?net= で指定されています': 'Set by ?net= in the URL',
  '{0} — ゲストから使うには「再起動」': '{0} — "Reboot" to use it from the guest',
  '切れた': 'disconnected',
  '繋がらない (wsslirpdは動いているか)': 'cannot connect (is wsslirpd running?)',
  'URLが不正: {0}': 'invalid URL: {0}',

  // ---- デバッガ ----
  'rustx86 デバッガ': 'rustx86 debugger',
  '元に戻す': 'Restore',
  '最小化 (裏の画面を覗く)': 'Minimize (to see the screen behind)',
  '覗く機械がまだ無い': 'There is no machine to inspect yet',
  '未実装: ': 'Not implemented: ',
  '直近256命令を残し始めた。残るのは実行した命令だけ — アイドル (HLT) 中は1命令も実行していないので増えない。キーを打つなどして働かせてから Show':
    'Now recording the last 256 instructions. Only executed instructions are kept — while idle (HLT) nothing executes, so nothing is added. Make the machine work, for example by typing a key, then press Show',
  'まだ何も残していない。Start recording のあと、機械に仕事をさせる (アイドル中は1命令も実行しない — キー入力やコマンドで起こす)':
    'Nothing has been recorded yet. Press Start recording, then give the machine work to do (while idle it executes nothing — wake it with a key or a command)',
};

export const EN_HTML = {
  slot: 'Choose a disk image, a Linux kernel or a snapshot,<br>or drag one onto this box to boot it',
  help:
    'Put an OS image next to this page and it can be booted from the OS library on the left ' +
    '(choosing an OS shows where to get it). ' +
    '<a href="./sources.en.html">Where the bundled OS images come from, and their source code</a>',
  netHint:
    'If you run the SLiRP backend (<a href="https://github.com/y6ui3i/wsslirp" target="_blank" ' +
    'rel="noopener">wsslirpd</a>) on your own machine, the defaults connect as they are. ' +
    'How it works, and how to use it from each guest, is in ' +
    '<a href="https://github.com/y6ui3i/rustx86/blob/main/docs/explanation/network.md" ' +
    'target="_blank" rel="noopener">network.md</a> (in Japanese).',

  'dbg.regs':
    'Orange marks what changed since last time. <code>executed</code> is ' +
    '<strong>the number of instructions actually executed</strong>; <code>steps</code> is the number of ' +
    'times the machine was advanced, which <strong>also goes up during HLT, to keep the devices ' +
    'running</strong>. The difference between the two is the time spent idle, and <code>goto</code> ' +
    'takes its position in <code>steps</code>.',
  'dbg.mode':
    'Real mode or protected mode. In protected mode it also shows <strong>the hidden registers behind ' +
    'the selectors</strong> (base and the D bit). When something dies in protected mode, the clue is ' +
    'usually here.',
  'dbg.next':
    'CS:IP, the instruction about to run (disassembled) and its raw bytes. The width switches between ' +
    '16 and 32 with the D bit of CS.',
  'dbg.mem':
    'Starts at <code>0x400</code> by default: the 256 bytes of the BIOS data area, which hold the ' +
    'keyboard queue, the modifier keys, the cursor, the video mode and the CRTC port number. ' +
    '<strong>It is the most information-dense page in real mode</strong>. Addresses are linear — with ' +
    'paging on (Linux) they go through the page tables. The kernel lives from <code>0xc0000000</code> ' +
    'up. Unmapped memory reads as <code>ff</code>.',
  'dbg.watch': 'Stops the machine and tells you <strong>which instruction did it</strong>.',
  'dbg.watchTips':
    'Worth watching: <code>0x450</code> cursor position / <code>0x417</code> modifier keys / ' +
    '<code>0x41a</code> keyboard queue / port <code>0x3d5</code> CRTC (hardware scrolling)',
  'dbg.trace':
    'The last N instructions actually executed. Use it when <strong>the place it fell over is not the ' +
    'scene of the crime</strong>. It costs time, so it is off by default. <strong>It does not grow ' +
    'during HLT</strong>, so if the instruction count and the last line are far apart, the machine was ' +
    'idle for all of that time.',
};

export const EN_MACHINES = {
  start: { label: 'Start' },
  elks: {
    sub: 'A UNIX on one floppy',
    note:
      'The login name is root. tetris / invaders / ttypong / sl / matrix are included. ' +
      'This OS hardly uses the BIOS; it drives the 8042 and the text VRAM directly. ' +
      'With the network enabled (?net=), ktcp comes up automatically at boot, and ' +
      'urlget http://example.com/ fetches HTML from the real internet ' +
      '(ELKS has no ping command. telnetd and ftpd are running too).',
    sourceLabel: 'ELKS releases',
  },
  freedos: {
    note:
      'Goes to the DOS prompt automatically and stops at **C:\\>**. A: is the FreeDOS 1.4 floppy, and ' +
      'C: is a BIOS hard disk (16MB FAT16): **DOOM shareware 1.9 (DOS version) is in C:\\DOOM**, and ' +
      'ELIZA / ZMIY / ROW4T / AIR / BOUNCE / DEBUG are in C:\\GAMES. `CD DOOM` → `DOOM` shows the ' +
      'title in mode 13h and the game is playable (arrows to move, Ctrl to fire, Esc for the menu; ' +
      'sound waits for OPL2). ' +
      'ZMIY draws a 50-row board and makes the visible 25-row window follow the snake with the CRTC ' +
      '(hardware scrolling). ' +
      'Only HANGMAN does not run, because it asks for CGA graphics. ' +
      "AIR plays Bach (Air on the G String) on the PC speaker, and BOUNCE is eight coloured balls " +
      'bouncing in mode 13h. ' +
      'In DEBUG (lDebug), AIR.COM → u 100 disassembles it. ' +
      'The screen, the keys and the disk all go through the BIOS, so this machine exercises the BIOS layer.',
    file: 'fd14boot.img (144m/x86BOOT.img in the distribution zip) + freedos-hdd.img.gz (built by make-doom-hdd.sh)',
  },
  linux: {
    label: 'Linux (console)',
    sub: "The screen is a serial terminal (ttyS0) — the browser's terminal draws the kernel's text output",
    note:
      'The kernel is loaded directly, without the BIOS, and entered at its 32-bit entry point. ' +
      '**The screen is a serial terminal (ttyS0)**: the kernel only sends characters, and the terminal ' +
      'on the browser side (ansi.js) draws them. From the guest there is no display device. ' +
      'Choosing it runs a real full boot from power-on, with the kernel log scrolling by (about 20 seconds). ' +
      'The state along the way can be kept with "Save snapshot" / "Load snapshot". ' +
      'Once the shell is up, ls / cat /proc/cpuinfo / snake / vi all work. ' +
      'The kernel and the root FS are the same as "Linux (framebuffer)" below; only the screen differs.',
  },
  'linux-fb': {
    label: 'Linux (framebuffer)',
    sub: 'The screen is 640×480 pixels — the kernel itself (efifb/fbcon) draws it',
    note:
      '**The screen is pixels**: at boot Linux is told about a 640×480×24bpp linear framebuffer, ' +
      "the kernel's efifb takes it, and fbcon draws with the kernel's own font. The browser only " +
      'shows those pixels and does not interpret any characters. The shell comes up on the screen ' +
      'side (tty1), and keys go into the kernel as a PS/2 keyboard (the serial side only gets a ' +
      'one-line banner). ' +
      'The kernel and the root FS are the same as "Linux (console)" above; **the only difference is ' +
      'whether there is a display device**. ' +
      'The boot takes more instructions by the amount fbcon draws (970M → 1160M), so it is listed ' +
      'as a separate machine. ' +
      'fbdev applications (links2 -g / Nano-X / SDL) run on this one.',
  },
  open: {
    label: 'Open image…',
    note:
      'Boots from a file on your computer. **It does not filter by extension** — what the file is ' +
      'gets decided from marks in its contents: a boot sector (0x55AA at the end) means a disk, ' +
      'ELF or "HdrS" means a Linux kernel (the initramfs is borrowed from next to the page), and ' +
      'a snapshot (.rx86snap) returns to that state. ' +
      'Dragging and dropping onto the start screen does the same.',
  },
  'Core-current.iso': {
    sub: 'Boots from the ISO — isolinux → a real Linux (20MB)',
    note:
      '**Boots from the ISO** (6c): the BIOS CD (INT 13h drive 0xE0) is read with El Torito, and ' +
      'isolinux prints boot:. Enter brings up Tiny Core 16.x and reaches tc@box:~$ (about 1.8G ' +
      'instructions). isolinux throws away the keyboard queue right after boot:, so press Enter ' +
      'twice. The NIC is an RTL8029 (ne2k-pci) and eth0 appears. The CD is also visible as ATAPI ' +
      '(IDE secondary, IRQ15) — Tiny Core brings up /dev/sr0 with its own pata_legacy + sr, so ' +
      '`mount /mnt/sr0` reads the contents of the ISO (boot/vmlinuz, core.gz) (the second stage of 6c)',
  },
  'initramfs-mini': {
    label: 'Mini (RAM)',
    note: '4MB. The default root FS, which goes straight to a shell. Runs in 128MB',
  },
  'disk-gcc': {
    label: 'With gcc (disk)',
    note:
      'A full gcc toolchain on /dev/vda over virtio-blk (a 34MB squashfs). The init of Mini finds it ' +
      'and moves in. Only what is read gets loaded into RAM, so **128MB is enough** — this is the ' +
      'one to use. Built with tools/images/sh/make-gcc-disk.sh',
  },
  'disk-x': {
    label: 'With X (disk)',
    note:
      'On /dev/vda over virtio-blk: Xorg (fbdev driver) + evdev + **icewm** + xterm, ' +
      'three browsers (**dillo** / w3m / links, with a CA bundle — https works too once a NIC is in), ' +
      'feh / xfe / xclock, xeyes, xcalc / xboard. 51MB gzipped. ' +
      'Boot it on the "Linux (framebuffer)" machine and type `startx`: ' +
      'X comes up at **1024×768** on efifb (there is no GPU, so everything is drawn in software). ' +
      'The mouse reaches the guest only while it is over the screen (no capture and no escape key; ' +
      'Esc belongs to vi). Built with tools/images/sh/make-x-disk.sh',
  },
  'initramfs-gcc': {
    label: 'With gcc (RAM)',
    sub: 'Everything in the initramfs',
    note:
      '34MB (84MB unpacked). The fallback that works without a disk. The unpacked contents sit in ' +
      'tmpfs as they are, so RAM is set to 256MB automatically. ' +
      'Built with tools/images/sh/make-gcc-initramfs.sh',
  },
};
