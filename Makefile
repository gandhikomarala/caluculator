.PHONY: all build test run

all: build test

build:
	@echo "Building caluculator..."
	@npm run build

test:
	@echo "Running test suites for caluculator..."
	@npm test

run:
	@echo "Starting caluculator..."
	@node server.js
