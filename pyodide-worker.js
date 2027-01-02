/* eslint-disable no-undef */
/**
 * Dedicated Web Worker running CPython 3.12 via Pyodide WebAssembly.
 * Simulates real Themis 1.9 File I/O (BAI<k>.INP -> BAI<k>.OUT) using Emscripten FS
 * with zero backend server cost and clean TLE termination from the main thread.
 */

const PYODIDE_INDEX = "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/";
let pyodideInstance = null;
let loadingPromise = null;

async function ensurePyodide() {
  if (pyodideInstance) return pyodideInstance;
  if (!loadingPromise) {
    loadingPromise = (async () => {
      self.postMessage({ type: "status", state: "loading", message: "Đang tải nhân CPython 3.12 WebAssembly (Pyodide)..." });
      importScripts(PYODIDE_INDEX + "pyodide.js");
      const py = await loadPyodide({ indexURL: PYODIDE_INDEX });
      pyodideInstance = py;
      const pyVer = py.runPython("import sys; sys.version.split()[0]");
      self.postMessage({ type: "status", state: "ready", version: pyVer, message: `CPython ${pyVer} WebAssembly sẵn sàng (0đ Server)` });
      return py;
    })();
  }
  return loadingPromise;
}

const RUNNER_PY = `
import io, os, sys, traceback

def _mysteam_run(code_str, bai_num, inp_text):
    inp_name = f"BAI{bai_num}.INP"
    out_name = f"BAI{bai_num}.OUT"
    for fn in (inp_name, out_name):
        if os.path.exists(fn):
            try:
                os.remove(fn)
            except OSError:
                pass
    with open(inp_name, "w", encoding="utf-8") as f:
        f.write(inp_text)

    orig_in, orig_out, orig_err = sys.stdin, sys.stdout, sys.stderr
    buf_out = io.StringIO()
    buf_err = io.StringIO()
    sys.stdin = io.StringIO(inp_text)
    sys.stdout = buf_out
    sys.stderr = buf_err

    err_msg = ""
    try:
        ns = {"__name__": "__main__"}
        exec(compile(code_str, f"BAI{bai_num}.py", "exec"), ns, ns)
    except SystemExit:
        pass
    except Exception:
        tb_lines = traceback.format_exc().strip().splitlines()
        err_msg = tb_lines[-1] if tb_lines else "Runtime Error"
    finally:
        # Flush & close any redirected file handles opened by user's _setup_io()
        if sys.stdout is not buf_out and sys.stdout is not orig_out:
            try:
                sys.stdout.flush()
                sys.stdout.close()
            except Exception:
                pass
        if sys.stdin is not orig_in:
            try:
                sys.stdin.close()
            except Exception:
                pass
        sys.stdin, sys.stdout, sys.stderr = orig_in, orig_out, orig_err

    has_out_file = os.path.exists(out_name)
    file_out = ""
    if has_out_file:
        with open(out_name, "r", encoding="utf-8", errors="replace") as f:
            file_out = f.read().strip()

    return {
        "err": err_msg,
        "has_file": has_out_file,
        "file_out": file_out,
        "stdout": buf_out.getvalue().strip(),
        "stderr": buf_err.getvalue().strip(),
    }
`;

let runnerInitialized = false;

self.onmessage = async (event) => {
  const msg = event.data || {};
  try {
    if (msg.type === "init") {
      await ensurePyodide();
      return;
    }

    if (msg.type === "run_test") {
      const py = await ensurePyodide();
      if (!runnerInitialized) {
        py.runPython(RUNNER_PY);
        runnerInitialized = true;
      }

      const fn = py.globals.get("_mysteam_run");
      const t0 = performance.now();
      const pyRes = fn(msg.code || "", Number(msg.bai || 1), msg.inp || "");
      const ms = Math.round((performance.now() - t0) * 10) / 10;
      const res = pyRes.toJs({ dict_converter: Object.fromEntries });
      pyRes.destroy();
      fn.destroy();

      let verdict = "AC";
      let detail = "Chuẩn File I/O Themis 1.9 (WASM)";
      const exp = (msg.expected || "").trim();

      if (res.err) {
        verdict = "RE";
        detail = res.err.slice(0, 140);
      } else if (msg.sandbox) {
        verdict = "OK";
        detail = res.has_file ? `Ghi tệp BAI${msg.bai}.OUT thành công` : "Xuất qua stdout";
      } else if (res.has_file) {
        if (res.file_out === exp) {
          verdict = "AC";
        } else {
          verdict = "WA";
          detail = `Kỳ vọng: ${exp.slice(0, 38)} | Nhận: ${res.file_out.slice(0, 38)}`;
        }
      } else if (res.stdout === exp) {
        verdict = "NO_FILE";
        detail = `Đúng qua stdout nhưng KHÔNG tạo tệp BAI${msg.bai}.OUT (Themis chấm 0đ!)`;
      } else {
        verdict = "NO_OUT";
        detail = `Không tạo tệp BAI${msg.bai}.OUT | stdout: ${res.stdout.slice(0, 38)}`;
      }

      self.postMessage({
        type: "test_result",
        reqId: msg.reqId,
        verdict,
        ms,
        detail,
        output: res.has_file ? res.file_out : res.stdout,
        hasFile: res.has_file,
      });
    }
  } catch (e) {
    self.postMessage({
      type: "error",
      reqId: msg.reqId,
      message: String(e && e.message ? e.message : e),
    });
  }
};
