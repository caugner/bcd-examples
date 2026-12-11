# bcd-examples

Examples to determine browser support in BrowserStack Live etc.

## Examples

- [API](./api/)
- [CSS](./css/)
- [HTML](./html/)
- [JavaScript](./javascript/)
- [Media](./media/)
- [Runner](./runner/)
- [Manifests](./manifests/)
- [SVG](./svg/)

## Runner

[`runner/`](./runner/) runs HTML typed into a textarea, or passed as URL-safe base64 of the UTF-8 HTML in the URL hash, so one-off testcases need no commit or deploy:

```sh
printf '%s' "$HTML" | base64 | tr '+/' '-_' | tr -d '=\n'
```

Open `https://bcd-examples.gh.caugner.de/runner/#<output>`. The code runs in a fresh iframe document and must print its own result.

## Development

1. Install Node.js.
1. Clone this repository.
1. Run `npm install`.
1. Run `npm start`.
1. Visit http://localhost:8080/ in your browser.

See: [Set up Local Testing - BrowserStack](https://www.browserstack.com/docs/live/local-testing/set-up-local-testing).
