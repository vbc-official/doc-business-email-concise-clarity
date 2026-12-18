# Writing Concise, High-Response Business Emails and Async Updates (Viết email công việc và cập nhật Async súc tích, tỷ lệ phản hồi cao)

> **Category / Danh mục:** Technical & Business Writing | **Repository:** `vbc-official/doc-business-email-concise-clarity` | **License:** MIT

- **EN:** Crafts concise, high-response business emails, Slack announcements, and async status updates using clear subject lines, upfront asks, scannable formatting, and explicit deadlines.
- **VI:** **Viết email công việc và cập nhật Async súc tích, tỷ lệ phản hồi cao** - Soạn email công việc, thông báo Slack và cập nhật trạng thái bất đồng bộ ngắn gọn với tiêu đề rõ ràng, yêu cầu đặt lên đầu, định dạng dễ lướt và hạn chót cụ thể.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Writing Concise, High-Response Business Emails and Async Updates** (**Viết email công việc và cập nhật Async súc tích, tỷ lệ phản hồi cao**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Sending an important cross-functional request, executive update, or client escalation email.
- Writing weekly async project status updates in Slack, Teams, or email.
- Shortening a long, rambling draft email that is likely to be skimmed or ignored.

**Sample Prompts (EN / VI):**
- *"Use `doc-business-email-concise-clarity` to execute Writing Concise, High-Response Business Emails and Async Updates for my current project."*
- *"Áp dụng skill `doc-business-email-concise-clarity` (Viết email công việc và cập nhật Async súc tích, tỷ lệ phản hồi cao) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Writing Concise, High-Response Business Emails and Async Updates."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Respect the reader's inbox: lead with the purpose or decision needed in the first 2 sentences.
- Make the ask unmistakable: bold the action item, owner, and deadline so nothing gets lost.
- One email, one topic: avoid bundling unrelated requests that stall replies.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Recipient & Relationship** | Who is receiving the message (executive, client, peer team) and their context level. |
| **Primary Ask or Goal** | What you need the reader to do, decide, or know after reading. |
| **Key Context & Constraints** | Essential background facts, dates, links, or options to choose from. |
| **Deadline & Tone** | Response-by date/time and desired tone (direct, warm-professional, urgent). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Recipient & Relationship": "<Who is receiving the message (executive, client,>",
  "Primary Ask or Goal": "<What you need the reader to do, decide, or know >",
  "Key Context & Constraints": "<Essential background facts, dates, links, or opt>",
  "Deadline & Tone": "<Response-by date/time and desired tone (direct, >"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Write a High-Signal Subject Line
  - Include an action tag when appropriate (`[Action Required]`, `[Decision Needed]`, `[FYI]`) plus the specific topic and date.
  - Keep subject lines under 60 characters so they do not truncate on mobile.

### Step 2: Front-Load the Purpose and Ask (First 2 Sentences)
  - State why you are writing and the exact action or decision needed in the opening lines.
  - If offering choices, present Option A vs Option B clearly with your recommendation.

### Step 3: Structure Supporting Context for 10-Second Scanning
  - Keep paragraphs to 2-3 lines max and use bullet points for 3+ items or dates.
  - Include direct links to docs or tickets rather than pasting walls of background text.

### Step 4: Close with Explicit Next Steps and Deadlines
  - State the exact deadline (including timezone) and what happens by default if no reply is received (when appropriate).
  - List named owners for multi-person threads.

### Step 5: Trim 25% Before Sending
  - Remove throat-clearing openers ('I hope this email finds you well, I just wanted to reach out...').
  - Verify tone is polite, confident, and free of passive-aggressive phrasing.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Subject Formula: `[Tag] Topic - Specific Outcome or Date` (e.g., `[Decision Needed] Q4 Vendor Renewal by Thu 5pm PT`).
- Length Target: 75-150 words for routine requests; <= 250 words for async status updates.
- The 'If-No-Reply' Clause: For low-risk approvals, state 'If I don't hear concerns by [Day/Time], I will proceed with Option A.'

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Burying the actual question in the final paragraph after 4 paragraphs of backstory.
- [!] Sending vague 'Quick question' or 'Following up' subject lines.
- [!] Using 'FYI' when you actually need someone to approve or review something.

### Verification Checklist
- [ ] Polished email or async update with specific subject line, upfront ask, scannable bullets, and clear deadline.
- [ ] Throat-clearing filler removed; core ask visible without scrolling.
- [ ] All referenced links, dates, and timezones verified.
- [ ] Word count kept concise (<= 150 words for asks, <= 250 for status updates).

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/doc-business-email-concise-clarity.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\doc-business-email-concise-clarity` (Windows) or `~/.gemini/config/plugins/doc-business-email-concise-clarity` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/doc-business-email-concise-clarity/` into `.agents/skills/doc-business-email-concise-clarity` or `.claude/skills/doc-business-email-concise-clarity`.

### Repository Layout / Cấu trúc tệp
```text
doc-business-email-concise-clarity/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/doc-business-email-concise-clarity/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
