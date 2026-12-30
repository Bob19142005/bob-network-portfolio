# 🌐 Bob Adly Pierre — Network & IT Portfolio

![Network Engineering](https://img.shields.io/badge/Network-Engineering-00b8ff?style=for-the-badge)
![Cisco](https://img.shields.io/badge/Cisco-Homelab-1BA0D7?style=for-the-badge&logo=cisco&logoColor=white)
![CCNA](https://img.shields.io/badge/CCNA-In%20Progress-orange?style=for-the-badge)
![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-black?style=for-the-badge&logo=github)

👉 **Live portfolio: [bob19142005.github.io/bob-network-portfolio](https://bob19142005.github.io/bob-network-portfolio/)**

---

## 👋 About Me

I'm **Bob Adly Pierre**, an IT Systems student at **Collège Boréal**, focused on
**network engineering, IT infrastructure and cybersecurity**.

I learn by building: I run a **physical Cisco homelab**, practise in Packet Tracer and
Hyper-V, and document every lab I complete. I'm currently preparing for the **Cisco CCNA**.

This repository holds the source of my portfolio website and a record of my progress.

---

## 🎥 Introduction Video

A 5-minute introduction: who I am, my physical Cisco homelab and the commands I use to verify a network.

<p align="center">
  <a href="https://bob19142005.github.io/bob-network-portfolio/video/intro.mp4">
    <img src="images/video-thumbnail.jpg" width="600" alt="Watch Bob's introduction video">
  </a>
</p>

<p align="center">▶️ <a href="https://bob19142005.github.io/bob-network-portfolio/video/intro.mp4"><strong>Watch the introduction video (5:00)</strong></a></p>

---

## 🎬 Lab Videos

Two labs filmed on my own Cisco equipment. Each one has a page with the topology, the commands and the tests.

| CCNA home lab | Employee onboarding |
|:---:|:---:|
| [![CCNA home lab video](images/ccna-home-lab-thumbnail.jpg)](https://bob19142005.github.io/bob-network-portfolio/video/ccna-home-lab.mp4) | [![Employee onboarding video](images/employee-onboarding-thumbnail.jpg)](https://bob19142005.github.io/bob-network-portfolio/video/employee-onboarding.mp4) |
| VLANs, router-on-a-stick and OSPF on 2 routers and 2 switches, with a real trunk error to fix. | "Permission denied": is it the network or the account? SSH, an access list, a Bash script and Linux groups. |
| ▶️ [Watch (3:07)](https://bob19142005.github.io/bob-network-portfolio/video/ccna-home-lab.mp4) | ▶️ [Watch (2:41)](https://bob19142005.github.io/bob-network-portfolio/video/employee-onboarding.mp4) |
| 📄 [Read the lab](labs/ccna-home-lab/README.md) | 📄 [Read the lab](labs/employee-onboarding/README.md) |

---

## 🖧 My Cisco Homelab

Rather than working only in simulators, I configure, test and troubleshoot on real Cisco hardware.

<p align="center">
  <img src="images/homelab.jpeg" width="600" alt="Bob's physical Cisco homelab">
</p>

| Equipment | Quantity |
|---|---|
| Cisco routers | 2 |
| Cisco Catalyst switches | 2 |
| Console cables, Ethernet cabling, workstation | — |

---

## 🚀 Projects

### ✅ Completed & documented

| # | Project | What I did | Tools | Link |
|---|---|---|---|---|
| 01 | **Cisco Multi-VLAN Network** | Multi-segment network with VLANs, inter-VLAN routing and IP addressing | Packet Tracer, VLAN, Subnetting | [Repo](https://github.com/Bob19142005/Projet) |
| 02 | **Windows Server 2022 & Hyper-V Lab** | Server VM with static IP, DNS, RDP and connectivity tests | Windows Server, Hyper-V | [Repo](https://github.com/Bob19142005/Projet) |
| 03 | **Hyper-V VM Inspection** | Checked a VM's state, memory and hardware with PowerShell | Hyper-V, PowerShell | [Lab](https://github.com/Bob19142005/INF1092-201-26E-01/tree/main/6.HyperV/300159437) |
| 04 | **Static IP & Remote Desktop** | Assigned a static IPv4 address and validated RDP access (port 3389) | IPv4, RDP | [Lab](https://github.com/Bob19142005/INF1092-201-26E-01/tree/main/7.IPconfig/300159437) |
| 05 | **Users, Groups & Permissions** | Automated local users and groups, set folder ACLs (least privilege) | PowerShell, ACL | [Lab](https://github.com/Bob19142005/INF1092-201-26E-01/tree/main/8.Users/300159437) |
| 06 | **Hyper-V Backup & Restore** | Exported, imported and restarted a VM to validate a backup procedure | Export-VM, Import-VM | [Lab](https://github.com/Bob19142005/INF1092-201-26E-01/tree/main/9.backup/300159437) |
| 07 | **Windows Server 2022 on a Physical Server** | Installed Windows Server 2022 Datacenter on a rack server, then set the server name and a static IP | Windows Server, BIOS/UEFI | [Lab](https://github.com/Bob19142005/INF1092-201-26E-01/tree/main/4.Windows/300159437) |
| 08 | **NVMe 1 TB Drive Installation** | Installed an NVMe drive, checked detection in BIOS/UEFI, then initialized, formatted and tested the volume | NVMe, Disk Management | [Lab](https://github.com/Bob19142005/INF1092-201-26E-01/tree/main/5.NVMe/300159437) |
| 09 | **HP ProLiant DL360 G6 Preparation** | Created a bootable Ubuntu USB drive with Rufus and connected the server's power and VGA cabling | Rufus, HP ProLiant | [Lab](https://github.com/Bob19142005/INF1092-201-26E-01/tree/main/3.IaC/300159437) |
| 10 | **Git & GitHub Basics** | First shared repository with a classmate: commits, pushes and collaboration | Git, GitHub | [Repo](https://github.com/Bob19142005/HelloGit) |
| 11 | **CCNA Home Lab** | Two sites on physical Cisco equipment: VLANs, trunks, router-on-a-stick and OSPF | Cisco IOS, Catalyst 3750 | [Lab](labs/ccna-home-lab/README.md) |
| 12 | **Employee Onboarding** | Diagnosed an SSH access problem, created the account with a Bash script, limited access with an ACL and Linux groups | Cisco 1921, Ubuntu, Bash | [Lab](labs/employee-onboarding/README.md) |

### 🚧 Homelab roadmap

| Lab | Topics | Status |
|---|---|---|
| Cisco homelab setup | Cisco IOS, CLI, console | 🚧 In progress |
| VLANs & 802.1Q trunking | VLAN, trunk links | ✅ [Documented](labs/ccna-home-lab/README.md) |
| Inter-VLAN routing | Router-on-a-stick | ✅ [Documented](labs/ccna-home-lab/README.md) |
| Spanning Tree & EtherChannel | STP, LACP, PAgP | 📅 Planned |
| OSPF routing | Routing table, OSPF neighbours | ✅ [Documented](labs/ccna-home-lab/README.md) |
| Static routing | Routing table | 📅 Planned |
| DHCP and NAT / PAT | Network services, address translation | 📅 Planned |
| ACLs & SSH | Extended ACL, SSH access | ✅ [Documented](labs/employee-onboarding/README.md) |
| Device security | Port security | 📅 Planned |
| **Final: enterprise network** | All of the above combined | 📅 Planned |

---

## 🧰 Skills & Tools

| Area | Technologies |
|---|---|
| Networking | TCP/IP, IPv4 / IPv6, subnetting, VLANs, STP |
| Routing & switching | Static routing, OSPF, trunking, EtherChannel |
| Network services | DHCP, DNS, NAT / PAT |
| Security | ACL, SSH, port security, least privilege |
| Systems | Windows Server 2022, Hyper-V, PowerShell, RDP |
| Tools | Cisco IOS, Packet Tracer, GNS3, Git & GitHub |
| Web (this site) | HTML, CSS, JavaScript |

### Cisco verification commands I use

```bash
show ip interface brief
show ip route
show ip ospf neighbor
show vlan brief
show running-config
ping <destination-ip>
traceroute <destination-ip>
```

---

## 📚 How I Document Each Lab

1. Objective
2. Topology (physical or logical)
3. Equipment and IP addressing plan
4. Configuration
5. Verification and test results
6. Problems encountered and troubleshooting
7. What I learned

---

## 📁 Repository Structure

```text
bob-network-portfolio/
├── index.html      # Portfolio page
├── css/style.css   # Styles
├── js/script.js    # Menu and scroll animations
├── images/         # Photos, thumbnails and diagrams
├── labs/           # One page per filmed lab
└── video/          # Introduction and lab videos
```

---

## 🔗 Contact

- **Portfolio:** [bob19142005.github.io/bob-network-portfolio](https://bob19142005.github.io/bob-network-portfolio/)
- **GitHub:** [github.com/Bob19142005](https://github.com/Bob19142005)

<p align="center">
  <strong>Building networks • Learning by doing • Documenting the journey</strong><br>
  © 2026 Bob Adly Pierre
</p>
