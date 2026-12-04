#!/usr/bin/env python3
# Uso: rellena datos-titular.json y ejecuta: python3 poner_datos.py
# Inserta en la Política de privacidad el apartado «Titular de la web y contacto».
import json,html,sys,pathlib
base=pathlib.Path(__file__).parent
d=json.loads((base/"datos-titular.json").read_text(encoding="utf-8"))
vacios=[k for k in ("nombre","nif","domicilio","email") if not str(d.get(k,"")).strip()]
if vacios:
    sys.exit("Faltan datos en datos-titular.json: "+", ".join(vacios))
e=lambda k:html.escape(str(d[k]).strip())
bloque=("<h2>Titular de la web y contacto</h2><p>Esta web es titularidad de "+e("nombre")+", con NIF "+e("nif")+" y domicilio en "+e("domicilio")+". Puedes contactar en "+e("email")+". El titular es quien trata los datos personales a los que se refiere esta política.</p>")
f=base/"privacidad"/"index.html"
t=f.read_text(encoding="utf-8")
if "<!--TITULAR-->" not in t:
    sys.exit("El apartado ya estaba insertado o el marcador no existe.")
f.write_text(t.replace("<!--TITULAR-->",bloque),encoding="utf-8")
print("Apartado insertado en privacidad/index.html")
