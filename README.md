# SOLVLABS Backend

## 1. Install

```bash
cd solvlabs/server
npm install
```

## 2. Configure `.env`

Open the `.env` file in `solvlabs/server` and set:

```env
PORT=5000
SMTP_USER=youraddress@gmail.com
SMTP_PASS=Generateit
```

| Variable | Meaning |
|---|---|
| `PORT` | Port the backend runs on |
| `SMTP_USER` | The Gmail address that sends the emails |
| `SMTP_PASS` | A Google **App Password**, not your normal Gmail password |

## 3. Create the SMTP user and password (Gmail)

**SMTP user:** your full Gmail address. A separate address for the company is a good idea.

**SMTP password:**

1. Sign in to that Gmail account.
2. Open <https://myaccount.google.com/security> and turn on **2-Step Verification**.
3. Open <https://myaccount.google.com/apppasswords>.
4. Enter a name, such as `SOLVLABS`, and select **Create**.
5. Copy the 16-character password into `SMTP_PASS`, without spaces.

If the App Passwords page is unavailable, your account or organization may not allow it.

## 4. Run

```bash
node app.js
```
The backend runs at <http://localhost:5000>.

## Security

- Never commit `.env`. Add it to `.gitignore`.
- Never share the App Password. If it leaks, delete it on the App Passwords page and create a new one.
