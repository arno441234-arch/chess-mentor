#!/usr/bin/env python3
"""Тестовый режим: копия сайта на этом компьютере с поддельным сервером.
Запуск: python3 tests/serve.py  →  http://localhost:8765
Настоящий Supabase не используется: аккаунты и прогресс учеников не затрагиваются.
Почта и пароль любые; всё, что введено, хранится в памяти и исчезает после остановки (Ctrl-C)."""
import json, os, time
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = int(os.environ.get('PORT', 8765))
USERS, DB, EVENTS = {}, {}, []
BANNER = '<div style="background:#c0392b;color:#fff;text-align:center;font-weight:800;padding:6px">ТЕСТОВЫЙ РЕЖИМ — это не настоящий сайт</div>'

class H(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(self, *a): pass
    def end_headers(self): self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def out(self, body, code=200, ctype='application/json'):
        b = (body if isinstance(body, str) else json.dumps(body)).encode()
        self.send_response(code); self.send_header('Content-Type', ctype + '; charset=utf-8'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)
    def uid(self): return self.headers.get('Authorization', '').replace('Bearer tok-', '')
    def do_GET(self):
        p = self.path.split('?')[0]
        if p in ('/', '/index.html'):
            with open(os.path.join(ROOT, 'index.html'), encoding='utf-8') as f: return self.out(f.read().replace('<body>', '<body>' + BANNER, 1), ctype='text/html')
        if p == '/config.js': return self.out("window.CHESS_CONFIG={url:location.origin,key:'test'};", ctype='application/javascript')
        if p == '/auth/v1/user': return self.out(next((u for u in USERS.values() if u['id'] == self.uid()), {}))
        if p == '/rest/v1/events': return self.out([e for e in reversed(EVENTS) if e.get('user_id') == self.uid()])
        if p == '/rest/v1/progress': return self.out([{'data': DB[self.uid()]}] if self.uid() in DB else [])
        return super().do_GET()
    def do_POST(self):
        p = self.path.split('?')[0]; n = int(self.headers.get('Content-Length') or 0); b = json.loads(self.rfile.read(n) or 'null')
        if p in ('/auth/v1/signup', '/auth/v1/token') and b and b.get('email'):
            u = USERS.setdefault(b['email'], {'id': 'u%d' % (len(USERS) + 1), 'aud': 'authenticated', 'role': 'authenticated', 'email': b['email'], 'user_metadata': b.get('data') or {}, 'app_metadata': {}, 'created_at': '2027-01-01T00:00:00Z'})
            return self.out({'access_token': 'tok-' + u['id'], 'refresh_token': 'r', 'expires_in': 300000, 'expires_at': int(time.time()) + 300000, 'token_type': 'bearer', 'user': u})
        if p == '/rest/v1/events': EVENTS.extend(b if isinstance(b, list) else [b]); return self.out('', 201)
        if p == '/rest/v1/progress':
            r = b[0] if isinstance(b, list) else b; DB[r['user_id']] = r['data']; return self.out([], 201)
        if p == '/auth/v1/logout': self.send_response(204); return self.end_headers()
        self.out({}, 404)

if __name__ == '__main__':
    print('Тестовый режим: http://localhost:%d  (остановить: Ctrl-C)' % PORT, flush=True)
    ThreadingHTTPServer.request_queue_size = 128  # браузер открывает много соединений сразу
    try: ThreadingHTTPServer(('127.0.0.1', PORT), H).serve_forever()
    except KeyboardInterrupt: pass
