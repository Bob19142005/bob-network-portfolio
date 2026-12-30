# CCNA Home Lab: VLANs, Router-on-a-Stick and OSPF

I built this network on real Cisco equipment: two sites, four VLANs, and two routers that share their routes with OSPF.

[![Watch the CCNA home lab video](../../images/ccna-home-lab-thumbnail.jpg)](https://bob19142005.github.io/bob-network-portfolio/video/ccna-home-lab.mp4)

▶️ **[Watch the video (3 min 07 s)](https://bob19142005.github.io/bob-network-portfolio/video/ccna-home-lab.mp4)** | 💬 [See the LinkedIn post](https://www.linkedin.com/feed/update/urn:li:activity:7541650878634852352/)

## Objective

Separate employees and administrators into different VLANs at each site, then let the two sites reach each other through dynamic routing.

## Topology

![Network topology](../../images/ccna-home-lab-topology.jpg)

| Site | Router | Switch | VLAN | Name | Network |
|---|---|---|---|---|---|
| 1 | R1 (router ID 1.1.1.1) | SW1, Catalyst 3750 | 10 | Employees | 10.10.10.0/24 |
| 1 | R1 | SW1 | 20 | Admin | 10.10.20.0/24 |
| 2 | R2 (router ID 2.2.2.2) | SW2, Catalyst 3750 | 30 | Employees | 10.20.30.0/24 |
| 2 | R2 | SW2 | 40 | Admin | 10.20.40.0/24 |

The two routers are connected through 192.168.100.0/30, in OSPF area 0.

## Main steps

The commands below are for site 1. Site 2 follows the same logic with VLANs 30 and 40.

**1. Create the VLANs on SW1**

```text
vlan 10
 name Employees
vlan 20
 name Admin
```

**2. Assign the switch ports**

```text
interface range fa1/0/1-10
 switchport mode access
 switchport access vlan 10
interface range fa1/0/11-20
 switchport mode access
 switchport access vlan 20
```

**3. Configure the trunk to the router**

```text
interface g1/0/1
 switchport trunk encapsulation dot1q
 switchport mode trunk
```

**4. Create one subinterface per VLAN on R1 (router-on-a-stick)**

```text
interface g0/0
 no shutdown
interface g0/0.10
 encapsulation dot1Q 10
 ip address 10.10.10.1 255.255.255.0
```

This IP address is the default gateway for the Employees VLAN. VLAN 20 gets its own subinterface in the same way.

**5. Share the routes with OSPF**

```text
router ospf 1
 router-id 1.1.1.1
 network 10.10.10.0 0.0.0.255 area 0
 network 10.10.20.0 0.0.0.255 area 0
 network 192.168.100.0 0.0.0.3 area 0
 passive-interface g0/0.10
 passive-interface g0/0.20
```

`passive-interface` still advertises the network, but stops sending OSPF messages to the users.

## The error I met

```text
Command rejected: An interface whose trunk encapsulation is "Auto"
can not be configured to "trunk" mode.
```

**Cause:** the Catalyst 3750 supports two trunk encapsulations, ISL and 802.1Q, and the port was still set to choose automatically.

**Fix:** set the encapsulation first with `switchport trunk encapsulation dot1q`, then enter `switchport mode trunk`.

## How to verify this lab

| Command | Question it answers |
|---|---|
| `show ip interface brief` | Are the interfaces up, with the right addresses? |
| `show interfaces trunk` | Is the trunk really up? |
| `show ip ospf neighbor` | Do the routers see each other? |
| `show ip route ospf` | Is every remote VLAN in the routing table? |
| `ping` | Can the VLANs reach each other? |

## What I learned

Read the error, fix it, then verify it. The switch told me exactly what was wrong.

---

Music: "Inspired" by Kevin MacLeod ([incompetech.com](https://incompetech.com)), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

[← Back to the portfolio](../../README.md)
