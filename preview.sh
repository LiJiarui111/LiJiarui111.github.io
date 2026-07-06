#!/usr/bin/env bash
# Preview this al-folio site locally at http://localhost:4000 with live reload.
# Usage: ./preview.sh   (Ctrl-C to stop)

set -e

# Use Homebrew Ruby 3.3 (matches the GitHub Actions deploy) ahead of system Ruby 2.6.
# Pinning to 3.3 keeps Gemfile.lock stable so bundle install never rewrites it.
export PATH="$(brew --prefix ruby@3.3)/bin:$PATH"

cd "$(dirname "$0")"

echo "Ruby: $(ruby --version)"
echo "Starting Jekyll at http://localhost:4000 (Ctrl-C to stop)..."
exec bundle exec jekyll serve --livereload
