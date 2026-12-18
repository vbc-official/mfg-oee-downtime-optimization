#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="278"
SKILL_SLUG="mfg-oee-downtime-optimization"
REPO_URL="https://github.com/vbc-official/mfg-oee-downtime-optimization.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Thời gian ca làm việc kế hoạch" "Tổng thời gian phân bổ cho máy chạy trong ca, trừ đi thời gian nghỉ ăn ca, họp đầu ca hoặc dừng theo kế hoạch không có đơn hàng."
  printf '  - %s: %s\n' "Nhật ký dừng máy (Downtime Log)" "Thời điểm bắt đầu - kết thúc, tổng số phút dừng và mã nguyên nhân dừng máy (hỏng cơ, điện, thiếu phôi, đổi mã)."
  printf '  - %s: %s\n' "Tốc độ thiết kế chuẩn (Ideal Cycle Time)" "Thời gian chu kỳ lý tưởng để sản xuất 1 sản phẩm hoặc sản lượng tối đa/giờ theo thông số nhà sản xuất máy."
  printf '  - %s: %s\n' "Sản lượng thực tế và sản lượng đạt" "Tổng số lượng sản phẩm máy đã chạy ra (Total Count) và số lượng đạt chất lượng lần đầu (Good Count), tách riêng phế phẩm và hàng sửa."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bộ quy chuẩn định nghĩa thời gian và bảng mã nguyên nhân dừng máy (Downtime Reason Code List)."
  printf '%s\n' "2. [ ] Bảng tính hoặc Dashboard theo dõi OEE (A, P, Q) theo ngày/tuần/ca và theo từng máy trọng yếu."
  printf '%s\n' "3. [ ] Biểu đồ Pareto phân tích Top 5 nguyên nhân gây dừng máy và tổn thất năng suất lớn nhất."
  printf '%s\n' "4. [ ] Kế hoạch hành động cải tiến (giảm đổi mã SMED, sửa lỗi lặp lại) kèm mục tiêu tăng % OEE cụ thể."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
