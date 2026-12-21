# AquatechVision production

Use Node 22, npm ci and npm run build. For development, run npm run dev.
Next.js generates next-env.d.ts automatically. Local SQLite lives under data/.
Use an isolated DATABASE_PATH for test builds. Production uses SQLite and the
application API. The original Supabase setup in ADMIN_SETUP.md is historical.

## Publishing

Work in a feature branch, review the changes, then merge into master.
Every push to master publishes to https://aquatechvision.com. Other branches
do not deploy. Monitor the Production workflow under GitHub Actions.
Compare https://aquatechvision.com/atv-version.txt with the commit SHA.

Actions builds once on Ubuntu. A separate job uses ATV_PRODUCTION_KEY with
a pinned SSH host key. The forced command accepts a full master SHA only.
If SSH times out, atv-poll.timer checks the public repository for a successful
build and an active deploy job. Keep the repository public for this setup.
The server builds from the same commit using npm ci in a new directory.
The build runs as aquavision, with a temporary database and no access to
the shared directory. A backup precedes switching the current symlink and
restarting the application. A brief interruption is possible.

## Server operations

- /srv/atv/current points at the running release in /srv/atv/releases.
- /srv/atv/shared/site.db and /srv/atv/shared/uploads persist between releases.
- /etc/aquavision.env holds runtime settings and secrets.
- /var/backups/aquavision holds daily and pre-deployment snapshots on the VPS.
- Check journalctl -u aquavision and journalctl -u atv-poll.service for failures.
- ops/deploy.sh and ops/poll.py mirror /usr/local/sbin/atv-deploy and
  /usr/local/sbin/atv-poll. Updating these root-owned scripts requires a
  separate administrator review and installation over SSH.

A failed server health check restores the previous code automatically.
For a later regression, revert the faulty commit and push the revert to master.
Do not restore the database automatically. Verify backups and account for writes
since the snapshot before any manual recovery. Use backward-compatible migrations.
A failed external Actions check alone does not undo a healthy server deployment.
