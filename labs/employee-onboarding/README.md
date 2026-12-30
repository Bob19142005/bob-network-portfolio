# Employee Onboarding: Network or Permissions Problem?

A new employee has the right server and the right address, but still gets "Permission denied." In this home lab simulation, I find the real cause, create the account with a Bash script, and check that access is limited to what the employee needs.

[![Watch the employee onboarding video](../../images/employee-onboarding-thumbnail.jpg)](https://bob19142005.github.io/bob-network-portfolio/video/employee-onboarding.mp4)

▶️ **[Watch the video (2 min 41 s)](https://bob19142005.github.io/bob-network-portfolio/video/employee-onboarding.mp4)** | 💬 [See the LinkedIn post](https://www.linkedin.com/feed/update/urn:li:activity:7543824428246376449/)

> The company (Maple Tech) and the employee (Alex Martin) are fictional.

## The problem

```text
PS C:\Users\Alex> ssh amartin@10.20.30.100
amartin@10.20.30.100's password:
Permission denied, please try again.
```

## The diagnosis

The server asked for a password. That means the SSH connection reached it, so the network was working. The real cause: Alex had no account on the server.

![Path from Alex's laptop to the server](../../images/employee-onboarding-path.jpg)

**Path:** Alex's laptop, Switch 1, Router 1, Router 2, Switch 2, server

| Equipment | Model |
|---|---|
| Two switches | Cisco Catalyst 3750 |
| Two routers, using OSPF | Cisco 1921 |
| Server | Ubuntu Linux, 10.20.30.100 |

## The solution

1. **Create the account.** I run `sudo bash onboard.sh`. The script asks for the name, email, phone number and department, then creates the user.
2. **Force a new password.** The script gives a temporary password. Alex must change it at the first login.
3. **Give only the right access.** Linux groups let Alex open `/srv/company/hr`, but not `/srv/company/it`.

## Security on the network

An access list on Router 1 allows SSH from the employee network to the server and blocks any other traffic to the server's network:

```text
Extended IP access list EMPLOYEES-IN
    10 permit tcp 10.10.10.0 0.0.0.255 host 10.20.30.100 eq 22
    20 deny ip 10.10.10.0 0.0.0.255 10.20.30.0 0.0.0.255 log
    30 permit ip 10.10.10.0 0.0.0.255 any
```

## Test results

| Test | Result |
|---|---|
| SSH to the server with the new account | ✅ Allowed |
| Password change at first login | ✅ Required |
| Open the HR folder | ✅ Allowed |
| Open the IT folder | ⛔ Permission denied, as intended |
| Ping the server | ⛔ Blocked by the access list, as intended |

I confirmed the rule on Router 1 with `show access-lists`, which displays the number of matches for each line.

## What I learned

Read the error before touching the network. It often tells you where not to look.

[← Back to the portfolio](../../README.md)
