# User Info API

This NestJS demo stores users in memory. Restarting the server clears all records.

Run `pnpm.cmd install --frozen-lockfile` on a fresh checkout, then `pnpm.cmd start` in PowerShell.
The server listens on 127.0.0.1 and uses port 3000 by default.
Set `$env:PORT = 3001` before starting to change the port.

## Try it in a second PowerShell window

```powershell
$url = 'http://127.0.0.1:3000/users'
$body = @{ name = 'Sam'; email = 'sam@example.com' } | ConvertTo-Json
$user = Invoke-RestMethod -Method Post -Uri $url -ContentType 'application/json' -Body $body
Invoke-RestMethod -Uri $url
Invoke-RestMethod -Uri "$url/$($user.id)"
$body = @{ name = 'Alex'; email = 'alex@example.com' } | ConvertTo-Json
Invoke-RestMethod -Method Put -Uri "$url/$($user.id)" -ContentType 'application/json' -Body $body
Invoke-RestMethod -Method Delete -Uri "$url/$($user.id)"
```

POST and PUT require a nonblank name of up to 100 characters and a valid email address.
Invalid input returns 400. Unknown user IDs return 404. Successful deletion returns 204.

Run `pnpm.cmd test` to build and run the HTTP tests on a temporary local port.
