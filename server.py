# 포트폴리오 로컬 서버 (PDF 다운로드용)
# 실행: python server.py  → 브라우저에서 http://localhost:8000 열기
# PDF 링크를 누르면 "열기"가 아니라 "다운로드"로 저장됩니다.

import http.server
import os

PORT = 8000


class PDFDownloadHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        if self.path.lower().endswith(".pdf"):
            self.send_header("Content-Disposition", 'attachment; filename="' + os.path.basename(self.path) + '"')
        super().end_headers()


os.chdir(os.path.dirname(os.path.abspath(__file__)))
with http.server.HTTPServer(("", PORT), PDFDownloadHandler) as httpd:
    print("포트폴리오 서버: http://localhost:%s" % PORT)
    print("PDF 다운로드 버튼을 누르면 파일로 저장됩니다. 종료: Ctrl+C")
    httpd.serve_forever()
