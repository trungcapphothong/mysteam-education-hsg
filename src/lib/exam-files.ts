import fs from "node:fs";
import path from "node:path";

export interface ReferenceSolutions {
  python: string | null;
  cpp: string | null;
}

export interface LoadedTestCase {
  name: string;
  input: string;
  expected: string;
}

function resolveProjectRoot(): string {
  const cwd = process.cwd();
  const parentExamBank = path.resolve(cwd, "..", "exam-bank");
  if (fs.existsSync(parentExamBank)) {
    return path.resolve(cwd, "..");
  }
  return cwd;
}

export function loadReferenceSolutions(examId: string, problemId: string): ReferenceSolutions {
  const root = resolveProjectRoot();
  const pyPath = path.join(root, "exam-bank", examId, "solutions_py", `${problemId}.py`);
  const cppPath = path.join(root, "exam-bank", examId, "solutions_cpp", `${problemId}.cpp`);

  let python: string | null = null;
  let cpp: string | null = null;

  try {
    if (fs.existsSync(pyPath)) python = fs.readFileSync(pyPath, "utf-8");
  } catch {
    python = null;
  }
  try {
    if (fs.existsSync(cppPath)) cpp = fs.readFileSync(cppPath, "utf-8");
  } catch {
    cpp = null;
  }

  return { python, cpp };
}

/**
 * Tải tối đa maxTests bộ test nhỏ/vừa từ themis-workspace/Tasks/<THEMIS_CODE>/Test01..
 * để chấm mẫu nhanh (< 5s tổng) ngay trong API route.
 */
export function loadThemisSampleTests(
  themisCode: string,
  problemId: string,
  maxTests = 5
): LoadedTestCase[] {
  const root = resolveProjectRoot();
  const taskDir = path.join(root, "themis-workspace", "Tasks", themisCode);
  if (!fs.existsSync(taskDir)) return [];

  const cases: LoadedTestCase[] = [];
  for (let i = 1; i <= maxTests; i++) {
    const num = String(i).padStart(2, "0");
    const testDir = path.join(taskDir, `Test${num}`);
    const inpPath = path.join(testDir, `${problemId}.INP`);
    const outPath = path.join(testDir, `${problemId}.OUT`);
    if (fs.existsSync(inpPath) && fs.existsSync(outPath)) {
      cases.push({
        name: `Test${num}`,
        input: fs.readFileSync(inpPath, "utf-8"),
        expected: fs.readFileSync(outPath, "utf-8").trim(),
      });
    }
  }
  return cases;
}
