"""Check approved public HTTPS URLs. HTTP status only, not an app health audit."""
import concurrent.futures
import datetime as dt
import json
from pathlib import Path
import urllib.error
import urllib.parse
import urllib.request

ROOT = Path(__file__).resolve().parents[1]

class SafeRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        old, new = map(urllib.parse.urlsplit, (req.full_url, newurl))
        host = lambda p: (p.hostname or '').removeprefix('www.')
        if new.scheme != 'https' or host(new) != host(old) or new.username or new.password or new.port not in (None, 443):
            raise urllib.error.HTTPError(req.full_url, 403, 'Redirect outside approved domain', headers, fp)
        return super().redirect_request(req, fp, code, msg, headers, newurl)

def classify(code):
    if 200 <= code < 300:
        return 'online'
    if code in (401, 403, 429):
        return 'restricted'
    if code in (404, 410) or 500 <= code < 600:
        return 'offline'
    return 'unknown'

def check(item):
    key, url = item
    result = {'url': url, 'status': 'unknown'}
    try:
        p = urllib.parse.urlsplit(url)
        if p.scheme != 'https' or not p.hostname or p.username or p.password or p.port not in (None, 443):
            return key, result
        req = urllib.request.Request(url, headers={'User-Agent':'4Z3S-Portfolio-Availability/1.0','Accept':'text/html'})
        with urllib.request.build_opener(SafeRedirect()).open(req, timeout=12) as response:
            code = response.status
    except urllib.error.HTTPError as error:
        code = error.code
        error.close()
    except (OSError, ValueError):
        return key, result
    return key, {**result,'http_code':code,'status':classify(code)}

def main():
    domains=json.loads((ROOT/'domains.json').read_text(encoding='utf-8'))
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as executor:
        projects=dict(executor.map(check, domains.items()))
    data={'checked_at':dt.datetime.now(dt.timezone.utc).isoformat(),'projects':projects}
    target=ROOT/'domain-status.json'
    temp=target.with_suffix('.json.tmp')
    temp.write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n',encoding='utf-8')
    temp.replace(target)
    for key, entry in projects.items():
        print(f'{key}: {entry["status"]} (HTTP {entry.get("http_code", "-")})')

if __name__=='__main__':
    main()
