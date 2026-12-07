package main

import (
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestInvitationHandler(t *testing.T) {
	parent := t.TempDir()
	root := filepath.Join(parent, "public")
	if err := os.MkdirAll(filepath.Join(root, "assets"), 0755); err != nil {
		t.Fatal(err)
	}
	for name, content := range map[string]string{
		"public/index.html":      "<!doctype html><title>Invitation</title>",
		"public/invitation.js":   "export const invitation = true;",
		"public/assets/logo.svg": "<svg></svg>",
		"private.txt":            "not public",
	} {
		if err := os.WriteFile(filepath.Join(parent, name), []byte(content), 0644); err != nil {
			t.Fatal(err)
		}
	}
	handler := invitationHandler(root)
	for _, test := range []struct {
		name, method, url, body, contentType string
		status                               int
	}{
		{"inviter query", "GET", "/?from=groom&lang=te", "<!doctype html><title>Invitation</title>", "text/html", 200},
		{"versioned module", "GET", "/invitation.js?v=current", "export const invitation = true;", "text/javascript", 200},
		{"nested artwork", "GET", "/assets/logo.svg", "<svg></svg>", "image/svg+xml", 200},
		{"head", "HEAD", "/?from=bride", "", "text/html", 200},
		{"health", "GET", "/healthz", "ok\n", "text/plain", 200},
		{"no listing", "GET", "/assets/", "", "", 404},
		{"missing asset", "GET", "/missing.js", "", "", 404},
		{"no traversal", "GET", "/../private.txt", "", "", 404},
		{"no writes", "POST", "/", "", "", 405},
	} {
		t.Run(test.name, func(t *testing.T) {
			response := httptest.NewRecorder()
			handler.ServeHTTP(response, httptest.NewRequest(test.method, test.url, nil))
			if response.Code != test.status {
				t.Fatalf("status = %d, want %d", response.Code, test.status)
			}
			if test.status == http.StatusOK && response.Body.String() != test.body {
				t.Errorf("body = %q, want %q", response.Body.String(), test.body)
			}
			if !strings.HasPrefix(response.Header().Get("Content-Type"), test.contentType) {
				t.Errorf("content type = %q, want %q", response.Header().Get("Content-Type"), test.contentType)
			}
			if response.Code == http.StatusOK && response.Header().Get("Cache-Control") == "" {
				t.Error("successful response must specify cache policy")
			}
		})
	}
}
