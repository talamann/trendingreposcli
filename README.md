# GithubTrendingCli
Project Url: [https://github.com/talamann/trendingreposcli](https://roadmap.sh/projects/github-trending-cli)
A small CLI that fetches trending GitHub repositories and displays them in a readable format.

## Prerequisites
- Node.js (v14+ recommended)
- GitHub Token available from settings

## Install
1. Clone the repo and change into the project directory.
2. Add github token to .env
3. Install dependencies:

```bash
npm install
```

## Usage
Set up the cli :
```bash
npm link
```
This will give you a command: trend-cli

```bash
trend-cli [--duration <day|week|month|year>] [--limit <number>]
```

Defaults:
- `--duration` defaults to `week`
- `--limit` defaults to `10`

Examples:

```bash
trend-cli --duration month --limit 20
trend-cli --duration day --limit 5
```

Notes:
- The tool uses the GitHub REST API for public repositories (no auth required for basic usage). Rate limits may apply.
- The CLI sorts results by star count and displays repository name, description, star count, and language.



## Error handling
The CLI includes basic handling for API errors and invalid input; check the terminal output for error messages.

## Example
See `todo.txt` for intended features and example usage.

## License
MIT
