#!/usr/bin/env bash
# Tạo lại mã QR khi đổi tên miền / đường dẫn website.
# Dùng: bash scripts/generate-qr.sh [URL]
# Mặc định: https://phamminhdang429.github.io/
set -euo pipefail

URL="${1:-https://phamminhdang429.github.io/}"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="$ROOT/assets/qr"
mkdir -p "$OUT"

# Mức sửa lỗi M, lề trắng 4 module (chuẩn quét), mỗi module 24px cho bản in.
qrencode -l M -m 4 -s 24 --foreground=0B0C0EFF --background=FFFFFFFF -o "$OUT/qr.png" "$URL"
qrencode -l M -m 4 -s 24 --foreground=0B0C0EFF --background=FFFFFFFF -t SVG -o "$OUT/qr.svg" "$URL"

echo "Đã tạo QR cho: $URL"
echo "  $OUT/qr.png"
echo "  $OUT/qr.svg"
