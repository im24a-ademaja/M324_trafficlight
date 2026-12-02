# Traffic light

Install dependencies with `npm ci`, then run the tests with `npm test`.

Run the API locally with `npm start`. It listens on port 3000 by default.

- `GET /api/welcome`
- `GET /api/trafficlight/:state/next`

Build and run the Docker image:

```sh
docker build -t trafficlight-api .
docker run --rm -p 3000:3000 trafficlight-api
```
