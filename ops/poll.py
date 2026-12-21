#!/usr/bin/python3
"""Fallback for GitHub runners unable to reach inbound SSH."""
import json
import pathlib
import subprocess
import urllib.request

repo = "eugenelyzya/aquatechvision"
base = pathlib.Path("/srv/atv")
sha = subprocess.check_output(
    ["git", "ls-remote", "https://github.com/" + repo + ".git", "refs/heads/master"],
    timeout=25, text=True
).split()[0]
if (base / "current").resolve().name.startswith(sha + "."):
    raise SystemExit


def actions(path):
    url = "https://api.github.com/repos/" + repo + "/actions/" + path
    with urllib.request.urlopen(url, timeout=15) as response:
        return json.load(response)


runs = actions("workflows/production.yml/runs?branch=master&head_sha=" + sha)
for run in runs["workflow_runs"]:
    if (run["head_sha"] != sha or run["event"] not in ("push", "workflow_dispatch")
            or run["status"] != "in_progress" or run["head_repository"]["full_name"] != repo):
        continue
    marker = base / "last-attempt"
    attempt = str(run["id"]) + "-" + str(run["run_attempt"])
    if marker.exists() and marker.read_text() == attempt:
        break
    jobs = actions("runs/" + str(run["id"]) + "/jobs")["jobs"]
    if (any(j["name"] == "build" and j["conclusion"] == "success" for j in jobs)
            and any(j["name"] == "deploy" and j["status"] == "in_progress" for j in jobs)):
        marker.write_text(attempt)
        subprocess.run(["/usr/local/sbin/atv-deploy", sha], check=True)
    break
