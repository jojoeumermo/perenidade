#!/bin/sh
# Instituto Lúcia — © Jonathan Santos. Licença: AGPL-3.0-or-later (veja LICENSE).
#
# Roda DENTRO do conteiner do Postgres. Separa a senha da BANCO_URL e entrega pelo PGPASSWORD,
# para ela nao aparecer na linha de comando (ps). Depois executa o comando recebido ("$@") com
# PG_URL_SEM_SENHA disponivel.
set -eu
u=$BANCO_URL
resto=${u#*://}
cred=${resto%%@*}
local=${resto#*@}
usuario=${cred%%:*}
senha_cod=${cred#*:}
senha_esc=$(printf '%s' "$senha_cod" | sed 's/%\([0-9A-Fa-f][0-9A-Fa-f]\)/\\x\1/g')
PGPASSWORD=$(printf '%b' "$senha_esc")
export PGPASSWORD
PG_URL_SEM_SENHA="postgresql://$usuario@$local"
export PG_URL_SEM_SENHA
unset BANCO_URL u cred senha_cod senha_esc
exec "$@"
