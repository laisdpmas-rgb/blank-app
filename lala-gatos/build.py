# -*- coding: utf-8 -*-
"""Gera CSVs e XLSX do banco. Uso: python3 build.py"""
import csv, os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.worksheet.table import Table, TableStyleInfo
from dados import *

OUT = os.path.dirname(os.path.abspath(__file__))
# Score 0-100 = 20 * (0.22*V + 0.22*S + 0.14*C + 0.14*A + 0.10*E + 0.18*D) * (0.85 + 0.03*P)
# P = pilares atendidos (0-5): problema real, info util, apelo visual, identificacao, compartilhamento
def score(v, s, c, a, e, d, p):
    return round(20 * (0.22*v + 0.22*s + 0.14*c + 0.14*a + 0.10*e + 0.18*d) * (0.85 + 0.03*p), 1)

def prio(x):
    return "A+" if x >= 85 else "A" if x >= 75 else "B" if x >= 65 else "C"

def reliab(src):
    if src == "TBD": return "Sem fonte (hipótese)"
    return "Snippet de busca, abrir e confirmar"

HDR = ["ID","Tema","Categoria","Subtema","Ideia","Gancho","Formato","Plataforma prioritária","Público","Dor ou desejo",
       "Origem (tipo de evidência)","Fonte (link)","Data da fonte","Data da descoberta","Confiabilidade da fonte",
       "Viral","Salvamento","Comercial","Autoridade","Facilidade","Diferenciação","Pilares (0-5)","Score (0-100)","Prioridade","Sazonalidade","Status"]
rows = []
seen = set()
for i, r in enumerate(IDEIAS, 1):
    cat, tema, sub, ideia, gancho, fmt, plat, pub, dor, evid, src, V, S_, C_, A, E_, D, P, saz = r
    assert ideia not in seen, ideia; seen.add(ideia)
    for n in (V, S_, C_, A, E_, D): assert 1 <= n <= 5
    t, url, dt, tipo, obs = FONTES[src]
    sc = score(V, S_, C_, A, E_, D, P)
    rows.append([f"LG-{i:03d}", tema, cat, sub, ideia, gancho, fmt, plat, pub, dor, evid, url or "A coletar", dt, HOJE, reliab(src),
                 V, S_, C_, A, E_, D, P, sc, prio(sc), saz, "Ideia"])
rows.sort(key=lambda x: -x[22])

def wcsv(name, hdr, data):
    with open(os.path.join(OUT, name), "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f); w.writerow(hdr); w.writerows(data)

wcsv("ideias.csv", HDR, rows)
prob = [[f"PR-{i:02d}", *p[:3], FONTES[p[3]][1] or "A coletar", p[4], p[5]] for i, p in enumerate(PROBLEMAS, 1)]
PH = ["ID","Problema real do tutor","Categoria","Tipo de evidência","Fonte","Ângulo de conteúdo","Tema ligado no banco"]
wcsv("problemas.csv", PH, prob)
tend = [[f"TI-{i:02d}", *t[:9], FONTES[t[9]][1] or "A coletar"] for i, t in enumerate(TENDENCIAS, 1)]
TH = ["ID","Tendência","Mercado","Plataforma","Evidência encontrada","Data","Indicador","Confiança","Potencial Lala","Abordagem original","Fonte"]
wcsv("tendencias_internacionais.csv", TH, tend)
prod = [[f"PD-{i:02d}", *p[:5], FONTES[p[5]][1] or "A coletar"] for i, p in enumerate(PRODUTOS, 1)]
DH = ["ID","Categoria de produto","Uso no conteúdo","Marketplaces a verificar","Sinal de popularidade (sem dados de vendas)","Cuidado/risco","Fonte"]
wcsv("produtos.csv", DH, prod)
fon = [[k, *v[:4], v[4]] for k, v in FONTES.items() if k != "TBD"]
wcsv("fontes.csv", ["Chave","Título","URL","Data","Tipo","Observação"], fon)

# XLSX
wb = Workbook()
def sheet(name, hdr, data, first=False, formula_score=False):
    ws = wb.active if first else wb.create_sheet()
    ws.title = name
    ws.append(hdr)
    for r in data: ws.append(r)
    for c in ws[1]:
        c.font = Font(bold=True, color="FFFFFF"); c.fill = PatternFill("solid", fgColor="3B2F5C")
        c.alignment = Alignment(wrap_text=True, vertical="center")
    ws.freeze_panes = "C2"
    for col in ws.columns:
        ws.column_dimensions[col[0].column_letter].width = min(max(len(str(col[0].value)) + 2, 12), 42)
    if formula_score:
        for n in range(2, ws.max_row + 1):  # Score vivo: V=P,S=Q,C=R,A=S,E=T,D=U,P=V
            ws[f"W{n}"] = f"=ROUND(20*(0.22*P{n}+0.22*Q{n}+0.14*R{n}+0.14*S{n}+0.10*T{n}+0.18*U{n})*(0.85+0.03*V{n}),1)"
            ws[f"X{n}"] = f'=IF(W{n}>=85,"A+",IF(W{n}>=75,"A",IF(W{n}>=65,"B","C")))'
    ws.auto_filter.ref = ws.dimensions
    return ws

sheet("Banco de ideias", HDR, rows, first=True, formula_score=True)
VIEWS = {
 "Virais": lambda r: r[15] >= 5,
 "Educativos": lambda r: r[18] >= 4 and r[2] != "Produtos",
 "Gatificação": lambda r: r[2] == "Gatificação",
 "Comportamento": lambda r: r[2] == "Comportamento",
 "Afiliados": lambda r: r[2] == "Produtos" or r[17] >= 5,
 "Sazonais": lambda r: bool(r[24]),
 "Tend. internacionais": lambda r: r[10] in ("Mercado/imprensa", "Dado de ferramenta") and r[20] >= 4,
 "Fáceis de produzir": lambda r: r[19] >= 5,
 "Comercial": lambda r: r[17] >= 4,
 "Diferenciadas": lambda r: r[20] >= 5,
}
for n, f in VIEWS.items():
    sub = [r for r in rows if f(r)]
    sheet(n[:31], HDR, sub)
    wcsv(f"views/{n.replace(' ', '_').replace('.', '')}.csv", HDR, sub) if os.makedirs(os.path.join(OUT, "views"), exist_ok=True) is None else None
sheet("30 problemas", PH, prob)
sheet("20 tendências intl", TH, tend)
sheet("30 produtos", DH, prod)
sheet("Fontes", ["Chave","Título","URL","Data","Tipo","Observação"], fon)
wb.save(os.path.join(OUT, "lala-banco-de-ideias.xlsx"))

from collections import Counter
print("ideias", len(rows), Counter(r[23] for r in rows), Counter(r[2] for r in rows))
for n, f in VIEWS.items(): print(n, sum(1 for r in rows if f(r)))
print("top10"); [print(r[0], r[22], r[4][:70]) for r in rows[:10]]
