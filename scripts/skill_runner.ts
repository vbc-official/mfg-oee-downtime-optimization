import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "278",
  "slug": "mfg-oee-downtime-optimization",
  "title": "Đo lường Hiệu suất thiết bị tổng thể (OEE) và giảm thời gian dừng máy",
  "description": "Thiết lập hệ thống thu thập dữ liệu, tính toán chuẩn xác chỉ số OEE (Availability x Performance x Quality), phân tích 6 tổn thất lớn của thiết bị và triển khai giải pháp giảm dừng máy không kế hoạch.",
  "category": "Sản xuất, Chất lượng, ISO & An toàn",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Thời gian ca làm việc kế hoạch",
      "detail": "Tổng thời gian phân bổ cho máy chạy trong ca, trừ đi thời gian nghỉ ăn ca, họp đầu ca hoặc dừng theo kế hoạch không có đơn hàng."
    },
    {
      "field": "Nhật ký dừng máy (Downtime Log)",
      "detail": "Thời điểm bắt đầu - kết thúc, tổng số phút dừng và mã nguyên nhân dừng máy (hỏng cơ, điện, thiếu phôi, đổi mã)."
    },
    {
      "field": "Tốc độ thiết kế chuẩn (Ideal Cycle Time)",
      "detail": "Thời gian chu kỳ lý tưởng để sản xuất 1 sản phẩm hoặc sản lượng tối đa/giờ theo thông số nhà sản xuất máy."
    },
    {
      "field": "Sản lượng thực tế và sản lượng đạt",
      "detail": "Tổng số lượng sản phẩm máy đã chạy ra (Total Count) và số lượng đạt chất lượng lần đầu (Good Count), tách riêng phế phẩm và hàng sửa."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Chuẩn hóa định nghĩa thời gian và bộ mã nguyên nhân dừng máy",
      "actions": [
        "Thống nhất công thức phân tách Thời gian dừng theo kế hoạch (Planned Downtime) và Thời gian dừng ngoài kế hoạch (Unplanned Downtime) để tránh làm đẹp số liệu.",
        "Ban hành danh mục mã lỗi dừng máy (Downtime Reason Codes) gồm: Hỏng thiết bị, Chuyển đổi mã/cài đặt máy, Thiếu nguyên liệu, Chờ QC, Dừng nhỏ."
      ]
    },
    {
      "stepTitle": "Thiết lập biểu mẫu hoặc hệ thống ghi nhận dữ liệu tại máy",
      "actions": [
        "Bố trí bảng ghi nhật ký vận hành tại từng máy trọng điểm (hoặc kết nối PLC/SCADA/MES) để công nhân ghi nhận ngay thời gian dừng và sản lượng cuối ca.",
        "Kiểm tra độ chính xác của tốc độ chu kỳ lý tưởng (Ideal Cycle Time) cho từng mã hàng trên từng máy cụ thể."
      ]
    },
    {
      "stepTitle": "Tính toán 3 thành phần A, P, Q và chỉ số OEE",
      "actions": [
        "Tính Availability (Mức độ sẵn sàng), Performance (Hiệu suất tốc độ) và Quality (Tỷ lệ chất lượng) theo từng ca, từng ngày và từng máy.",
        "Nhân 3 thành phần để ra chỉ số OEE tổng hợp và đối chiếu với chuẩn ngành hoặc mục tiêu nội bộ."
      ]
    },
    {
      "stepTitle": "Phân tích Pareto 6 tổn thất lớn và xác định nút thắt",
      "actions": [
        "Vẽ biểu đồ Pareto theo số phút dừng máy và số lượng tổn thất để tìm ra 20% nguyên nhân gây ra 80% thời gian mất mát.",
        "Phân loại tổn thất thuộc trách nhiệm Bảo trì (hỏng máy), Kỹ thuật (tốc độ chậm, lỗi quy trình), Kế hoạch (chờ phôi, đổi mã nhiều) hay Vận hành."
      ]
    },
    {
      "stepTitle": "Triển khai hành động cải tiến giảm dừng máy và duy trì",
      "actions": [
        "Áp dụng SMED để tách các bước chuẩn bị khuôn/vật tư ra ngoài thời gian dừng máy (External Setup), rút ngắn thời gian chuyển đổi mã hàng.",
        "Thực hiện khắc phục sự cố lặp lại (PM/TPM) cho top 3 lỗi hỏng máy hàng đầu và đánh giá lại xu hướng OEE hằng tuần."
      ]
    }
  ],
  "rules": [
    "Availability (A) = Thời gian chạy máy thực tế (Run Time) / Thời gian sản xuất kế hoạch (Planned Production Time).",
    "Performance (P) = (Ideal Cycle Time x Tổng sản lượng chạy ra) / Thời gian chạy máy thực tế (Run Time). Đảm bảo P <= 100% (nếu vượt 100% phải rà lại Ideal Cycle Time).",
    "Quality (Q) = Sản lượng đạt chuẩn ngay lần đầu (Good Count) / Tổng sản lượng chạy ra (Total Count).",
    "OEE = A x P x Q (Ví dụ: A = 85%, P = 90%, Q = 98% => OEE = 74.97%)."
  ],
  "pitfalls": [
    "Đưa thời gian đổi mã hàng hoặc hỏng máy nhẹ vào mục 'dừng kế hoạch' để làm tăng giả tạo chỉ số Availability.",
    "Dùng tốc độ máy thực tế cũ làm chuẩn thay vì tốc độ thiết kế tối ưu, khiến Performance vượt quá 100% và che giấu tổn thất chạy chậm.",
    "Chỉ tính OEE trung bình cho cả nhà máy mà không tính riêng cho máy nút thắt cổ chai (Bottleneck), dẫn đến cải tiến dàn trải không tăng sản lượng chung."
  ],
  "checklist": [
    "Bộ quy chuẩn định nghĩa thời gian và bảng mã nguyên nhân dừng máy (Downtime Reason Code List).",
    "Bảng tính hoặc Dashboard theo dõi OEE (A, P, Q) theo ngày/tuần/ca và theo từng máy trọng yếu.",
    "Biểu đồ Pareto phân tích Top 5 nguyên nhân gây dừng máy và tổn thất năng suất lớn nhất.",
    "Kế hoạch hành động cải tiến (giảm đổi mã SMED, sửa lỗi lặp lại) kèm mục tiêu tăng % OEE cụ thể."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
