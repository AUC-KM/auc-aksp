# Putting AKSP live

`main` is the everyday work. The branch `deployment-staged` is what the site shows, and the only branch the server deploys.

```
main  --(pull request, merged by a person)-->  deployment-staged  --(git push from the PC)-->  the server builds and deploys
```

Merging on GitHub changes nothing on the site. The site changes only when `deployment-staged` is pushed to the server.
`deployment-staged` is `main` plus the server's settings and the `deploy/` folder. It is never merged back into `main`.

## Every deploy

On GitHub: open a pull request from `main` to `deployment-staged` and merge it. Then, on the PC, in the project folder:

```powershell
git fetch origin
git push server origin/deployment-staged:refs/heads/deployment-staged
```

This does not touch the files in the project folder, whatever branch it is on.

On the server:

```bash
sudo aksp-deploy status   # what is live, and whether a deploy is running
sudo aksp-deploy log      # watch it
sudo aksp-deploy back     # undo the last deploy
sudo aksp-deploy          # try again
```

## What a deploy does

1. Builds the pages while the site stays up. Skipped when the page files did not change.
2. Backs up the database, the settings and the current pages. The last 5 are kept.
3. Puts in the new settings.
4. Restarts. If only the pages changed, the data service keeps running; otherwise the site is down for a few minutes.
5. Checks the pages and the number of records in search. If a step fails, the old version comes back.

A deploy never changes records, uploaded files or `.env`. Records are loaded on their own, see below.
Going back restores the settings and pages, not the database: its backup is kept in case it is needed.

From the first deploy on, the site's folder on the server follows `deployment-staged`. Do not run `git pull` or change files there by hand: the next deploy replaces them.

## Loading new records

This replaces **all** records, files and accounts on the site with the package made on the PC. The site is down while it runs.

1. PC: copy the package folder: `scp -r <package folder> <login>@<server>:aksp-records`
2. Server:

```bash
sudo aksp-deploy load            # checks the package, asks, backs up, loads, puts the site's address in the records, checks
sudo aksp-deploy load back       # put the records from before back
sudo aksp-deploy load clean      # once the site was checked: delete the records from before, for good
```

If a step fails, the records from before come back by themselves. If a load was cut off, run it again: it first puts the files from before back. The passwords in the package stop working before the site opens; at the end the load asks for a new administrator password (later: `sudo aksp-deploy load password`).

## Setting it up, once

1. PC: `ssh <login>@<server> "git init -q --bare aksp.git && echo READY"`
2. PC, in the project folder: `git remote add server <login>@<server>:aksp.git`, then the two commands above.
3. Server: `git -C ~/aksp.git show deployment-staged:deploy/setup.sh | sudo bash`. It does not change the site. It shows what the first deploy would change.
4. Server: `sudo aksp-deploy` for the first deploy. Later pushes deploy by themselves.
