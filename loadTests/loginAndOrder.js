import { sleep, group } from 'k6'
import http from 'k6/http'
import jsonpath from 'https://jslib.k6.io/jsonpath/1.0.2/index.js'

export const options = {
  cloud: {
    distribution: { 'amazon:us:ashburn': { loadZone: 'amazon:us:ashburn', percent: 100 } },
    apm: [],
  },
  thresholds: {},
  scenarios: {
    Scenario_1: {
      executor: 'ramping-vus',
      gracefulStop: '30s',
      stages: [
        { target: 5, duration: '5s' },
        { target: 15, duration: '10s' },
        { target: 10, duration: '1m' },
        { target: 0, duration: '5s' },
      ],
      gracefulRampDown: '30s',
      exec: 'scenario_1',
    },
  },
}

export function scenario_1() {
  let response

  const vars = {}

  group('page_4 - https://pizza.duckyith.click/', function () {
    // Main page
    response = http.get('https://pizza.duckyith.click/', {
      headers: {
        accept:
          'text/html,application/xhtml+xml,application/xml;q=0.9,image/jxl,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        'cache-control': 'max-age=0',
        'if-modified-since': 'Wed, 21 Oct 2026 23:45:25 GMT',
        'if-none-match': '"3b4f3bae669f57d0dad624e0582d21de"',
        priority: 'u=0, i',
        'sec-ch-ua': '"Chromium";v="158", "Not.A/Brand";v="24", "Google Chrome";v="158"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'document',
        'sec-fetch-mode': 'navigate',
        'sec-fetch-site': 'same-origin',
        'sec-fetch-user': '?1',
        'upgrade-insecure-requests': '1',
      },
    })
    sleep(1)

    // Login
    response = http.put(
      'https://pizza-service.duckyith.click/api/auth',
      '{"email":"j@j","password":"j"}',
      {
        headers: {
          accept: '*/*',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          'content-type': 'application/json',
          origin: 'https://pizza.duckyith.click',
          priority: 'u=1, i',
          'sec-ch-ua': '"Chromium";v="158", "Not.A/Brand";v="24", "Google Chrome";v="158"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'same-site',
        },
      }
    )

    vars['token1'] = jsonpath.query(response.json(), '$.token')[0]

    sleep(1)

    // Get menu
    response = http.get('https://pizza-service.duckyith.click/api/order/menu', {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        authorization: `Bearer ${vars['token1']}`,
        'content-type': 'application/json',
        'if-none-match': 'W/"2-l9Fw4VUO7kr8CvBlt4zaMCqXZ0w"',
        origin: 'https://pizza.duckyith.click',
        priority: 'u=1, i',
        'sec-ch-ua': '"Chromium";v="158", "Not.A/Brand";v="24", "Google Chrome";v="158"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-site',
      },
    })

    // Get franchises
    response = http.get(
      'https://pizza-service.duckyith.click/api/franchise?page=0&limit=20&name=*',
      {
        headers: {
          accept: '*/*',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          authorization: `Bearer ${vars['token1']}`,
          'content-type': 'application/json',
          'if-none-match': 'W/"1e-wrsDx0h5OPjkp6TlumqhNS8N8W8"',
          origin: 'https://pizza.duckyith.click',
          priority: 'u=1, i',
          'sec-ch-ua': '"Chromium";v="158", "Not.A/Brand";v="24", "Google Chrome";v="158"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'same-site',
        },
      }
    )
    sleep(1)

    // Check user
    response = http.get('https://pizza-service.duckyith.click/api/user/me', {
      headers: {
        accept: '*/*',
        'accept-encoding': 'gzip, deflate, br, zstd',
        'accept-language': 'en-US,en;q=0.9',
        authorization: `Bearer ${vars['token1']}`,
        'content-type': 'application/json',
        origin: 'https://pizza.duckyith.click',
        priority: 'u=1, i',
        'sec-ch-ua': '"Chromium";v="158", "Not.A/Brand";v="24", "Google Chrome";v="158"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"Windows"',
        'sec-fetch-dest': 'empty',
        'sec-fetch-mode': 'cors',
        'sec-fetch-site': 'same-site',
      },
    })
    sleep(1)

    // Make Order
    response = http.post(
      'https://pizza-service.duckyith.click/api/order',
      '{"items":[{"menuId":1,"description":"Veggie","price":0.0038}],"storeId":"3","franchiseId":2}',
      {
        headers: {
          accept: '*/*',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          authorization: `Bearer ${vars['token1']}`,
          'content-type': 'application/json',
          origin: 'https://pizza.duckyith.click',
          priority: 'u=1, i',
          'sec-ch-ua': '"Chromium";v="158", "Not.A/Brand";v="24", "Google Chrome";v="158"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'same-site',
        },
      }
    )
    sleep(1)

    // Verify Order
    response = http.post(
      'https://pizza-factory.cs329.click/api/order/verify',
      '{"jwt":"eyJpYXQiOjE3OTYzMzU0NTIsImV4cCI6MTc5NjQyMTg1MiwiaXNzIjoiY3MzMjkuY2xpY2siLCJhbGciOiJSUzI1NiIsImtpZCI6Ik9TcF94VzhlM3kwNk1KS3ZIeW9sRFZMaXZXX2hnTWxhcFZSUVFQVndiY0UifQ.eyJ2ZW5kb3IiOnsiaWQiOiJicmFkeWl0aCIsIm5hbWUiOiJCcmFkeSBTY290dCJ9LCJkaW5lciI6eyJpZCI6MiwibmFtZSI6ImpAaiIsImVtYWlsIjoiakBqIn0sIm9yZGVyIjp7Iml0ZW1zIjpbeyJtZW51SWQiOjEsImRlc2NyaXB0aW9uIjoiVmVnZ2llIiwicHJpY2UiOjAuMDAzOH1dLCJzdG9yZUlkIjoiMyIsImZyYW5jaGlzZUlkIjoyLCJpZCI6Mn19.eIpvwJgys6x_w01mOpPCaUhPmanarOo6Nmg1HwHTalkksA1rDMbUM35NJC2-nNZ-KUUzCuC3OG9p1BBq-hhk5wAwLnAtSgua64EYTcsQoGVAdtSMr4FMvlD4gYVX8vUS1aAEAs6IkJAqhfeZ94Mnp2tUkZhXF-PgaNtzB8lSqCaRrOVrd5lgg1EpveW4UATkBE7VV3wjUCj_aAX0zAmd8_ha9Ki2GrSXkGPTkzDAw5905o-w__0BeVBUEawNY78Vbw6_uUbZN7DGeS1OHR9V3fEUINGFD7MoyDn9xbAs8qjqPuC5JQ2KqKosFR9jLp0-VH2KQVrmHjPnZ-3gY5584mhbppjmkH0PdgnArsJ-Cj9sBF-Vpd9wGXPNSmP5YxXHgSqTURggIGo3vII5iFQQohzpoqjxgW_klZcz0yWfl29GD5xLPxUMGuO8QhqSFDZNC6bRwDZsWeiiFNpSK-vlj6hHmc2EGZfgk8IZulrL0k23ANE4HPi-BaRTKDRFk0qhTi6TP41MXikCv7vDrGWmk4LlaJnj4I5eevE9CetmCirJjAcSAaHjgNphD3pUcWapnxVE7Ew0JSX8GWSx218pq72t-19FMYC2odKImzManQKYuUcAPIHfNYH7l1zEx9OQVFCrLGiFqs7J0qmKJQJvJlydWM5UiYc74xk1vhOLQk0"}',
      {
        headers: {
          accept: '*/*',
          'accept-encoding': 'gzip, deflate, br, zstd',
          'accept-language': 'en-US,en;q=0.9',
          authorization: `Bearer ${vars['token1']}`,
          'content-type': 'application/json',
          origin: 'https://pizza.duckyith.click',
          priority: 'u=1, i',
          'sec-ch-ua': '"Chromium";v="158", "Not.A/Brand";v="24", "Google Chrome";v="158"',
          'sec-ch-ua-mobile': '?0',
          'sec-ch-ua-platform': '"Windows"',
          'sec-fetch-dest': 'empty',
          'sec-fetch-mode': 'cors',
          'sec-fetch-site': 'cross-site',
          'sec-fetch-storage-access': 'active',
        },
      }
    )
  })
}
