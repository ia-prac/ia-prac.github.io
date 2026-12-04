#!/usr/bin/env python3
# Uso: python3 poner_dominio.py https://tudominio.com
import sys,pathlib
d=sys.argv[1].rstrip("/")
n=0
for f in pathlib.Path(__file__).parent.rglob("*"):
    if f.suffix in (".html",".xml",".txt",".md") and f.name!="README.md":
        t=f.read_text(encoding="utf-8")
        if "https://DOMINIO-PENDIENTE" in t:
            f.write_text(t.replace("https://DOMINIO-PENDIENTE",d),encoding="utf-8");n+=1
print("Archivos actualizados:",n)
