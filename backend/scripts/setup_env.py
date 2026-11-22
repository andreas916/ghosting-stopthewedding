"""Create a fresh local .env without printing secrets or overwriting an existing file."""
from pathlib import Path
import os,secrets
root=Path(__file__).resolve().parents[1]
target=root/'.env'
if target.exists():
    raise SystemExit('.env sudah ada; file tidak diubah.')
text=(root/'.env.example').read_text()
text=text.replace('PARTNER_EDUCATION_KEY=\n','PARTNER_EDUCATION_KEY='+secrets.token_urlsafe(32)+'\n')
text=text.replace('PARTNER_HEALTH_KEY=\n','PARTNER_HEALTH_KEY='+secrets.token_urlsafe(32)+'\n')
fd=os.open(target,os.O_WRONLY|os.O_CREAT|os.O_EXCL,0o600)
with os.fdopen(fd,'w') as f:f.write(text)
print('.env dibuat dengan dua API key berbeda. Token tidak dicetak.')
