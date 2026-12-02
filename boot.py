# Runs inside Pyodide (Python in the browser). Gives notebook-style cells:
# shared variables, last-expression display, captured output, matplotlib images.
import sys, io, ast, os, json, base64, builtins, linecache, traceback

os.environ.setdefault("MPLBACKEND", "AGG")
_g = {"__name__": "__main__", "__builtins__": builtins}


def _input(prompt=""):
    raise RuntimeError(
        "input() cannot ask for typing inside this app. "
        "Put the value in a variable instead, e.g.  name = 'Asha'"
    )


builtins.input = _input


def _fmt_error(e):
    if isinstance(e, SyntaxError):
        return "".join(traceback.format_exception_only(type(e), e))
    tb = e.__traceback__
    while tb is not None and tb.tb_frame.f_code.co_filename != "<cell>":
        tb = tb.tb_next
    lines = ["Traceback (most recent call last):\n"]
    lines += traceback.format_list(traceback.extract_tb(tb))
    lines += traceback.format_exception_only(type(e), e)
    return "".join(lines)


def _figures(items):
    plt = sys.modules.get("matplotlib.pyplot")
    if plt is None:
        return
    try:
        for num in plt.get_fignums():
            fig = plt.figure(num)
            b = io.BytesIO()
            fig.savefig(b, format="png", dpi=110, bbox_inches="tight")
            items.append({"t": "img", "v": base64.b64encode(b.getvalue()).decode()})
        plt.close("all")
    except Exception as ex:  # never let plotting break the cell
        items.append({"t": "text", "v": "(could not draw figure: %s)\n" % ex})


def _run_cell(code):
    items, err = [], None
    buf = io.StringIO()
    old = (sys.stdout, sys.stderr)
    sys.stdout = sys.stderr = buf
    try:
        linecache.cache["<cell>"] = (len(code), None, code.splitlines(True), "<cell>")
        tree = ast.parse(code, "<cell>", "exec")
        last = None
        if tree.body and isinstance(tree.body[-1], ast.Expr):
            last = ast.Expression(tree.body.pop().value)
        exec(compile(tree, "<cell>", "exec"), _g)
        if last is not None:
            v = eval(compile(last, "<cell>", "eval"), _g)
            if v is not None:
                _g["_"] = v
                html = None
                if type(v).__module__.split(".")[0] in ("pandas", "polars") and hasattr(v, "_repr_html_"):
                    try:
                        html = v._repr_html_()
                    except Exception:
                        html = None
                if html:
                    items.append({"t": "html", "v": html})
                else:
                    print(repr(v))
    except SystemExit:
        pass
    except BaseException as e:  # noqa
        err = _fmt_error(e)
    finally:
        sys.stdout, sys.stderr = old
    text = buf.getvalue()
    out = []
    if text:
        out.append({"t": "text", "v": text})
    out += items
    _figures(out)
    return json.dumps({"items": out, "error": err})
