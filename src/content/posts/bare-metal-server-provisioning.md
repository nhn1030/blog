
---
docId: "LAB-001"
title: "Bare-Metal Server Provisioning"
description: "A practical study of physical server deployment, hardware configuration, network connectivity and operating system provisioning."

pubDate: 2026-12-13
updatedDate: 2026-12-13

category: "LAB"
documentType: "laboratory"
revision: "1.0"

verification:
  - type: "verified"
    description: "Linux system inspection commands tested in a laboratory environment."
  - type: "documented"
    description: "Hardware installation procedures based on vendor documentation."

tags:
  - bare-metal
  - server
  - provisioning
  - infrastructure

draft: false
---

# Bare-Metal Server Provisioning

## Abstract

Bare-metal provisioning is the process of preparing physical server
hardware for production workloads.

Unlike virtual machine provisioning, this process involves direct
interaction with physical components, firmware, networking interfaces
and operating system installation.

This document explores a practical deployment workflow for an
enterprise x86 server.

## 1. Infrastructure Overview

A physical server is not simply a computer mounted inside a rack.
It is a combination of compute, storage, networking and power
subsystems that must operate together.

![Enterprise data center server racks](https://upload.wikimedia.org/wikipedia/commons/a/aa/CSIRO_ScienceImage_2042_A_row_of_computer_servers_in_a_server_rack.jpg)

*Figure 1. Server infrastructure housed in a data center. Photo: CSIRO, CC BY 3.0.*

### 1.1 Hardware Components

A typical enterprise server consists of the following components:

- CPU: Executes computational workloads.
- RAM: Provides volatile memory for running processes.
- Storage: Provides persistent data storage.
- NIC: Connects the server to the network.
- PSU: Supplies electrical power to the system.
- BMC: Provides out-of-band hardware management.

### 1.2 Example Hardware Specification

| Component | Specification | Purpose |
|---|---|---|
| CPU | Intel Xeon / AMD EPYC | Compute |
| Memory | 512 GB DDR5 ECC | System memory |
| Storage | 2 × 1.92 TB NVMe | Local storage |
| Network | 2 × 25GbE NIC | Data connectivity |
| Management | BMC / Redfish | Remote management |
| Power | Redundant PSU | Power redundancy |

The actual configuration depends on workload requirements,
hardware compatibility and operational constraints.

## 2. Provisioning Workflow

A repeatable provisioning process helps reduce deployment errors.

The general workflow consists of:

1. Hardware inventory and verification
2. Rack mounting and physical installation
3. Power connectivity
4. Network connectivity
5. Hardware health verification
6. Operating system installation
7. Initial system configuration
8. Operational handover

### 2.1 Hardware Inventory

Before installation, record the hardware configuration.

Example inventory structure:

```yaml
server:
  hostname: lab-node-01
  vendor: Dell
  platform: x86_64

  cpu:
    model: Intel Xeon
    sockets: 2

  memory:
    capacity: 512GB
    type: DDR5 ECC

  storage:
    - device: nvme0n1
      capacity: 1.92TB

  network:
    - interface: eno1
      speed: 25Gbps
    - interface: eno2
      speed: 25Gbps
```

This configuration is an illustrative inventory record,
not a vendor-specific deployment manifest.

### 2.2 Physical Installation

The physical installation process includes:

- Verify rack unit availability.
- Confirm rail compatibility.
- Install the server chassis.
- Connect power cables.
- Connect network interfaces.
- Verify system status indicators.

**Important:** Always follow the hardware vendor's installation
and electrical safety procedures.

## 3. Network Configuration

Network connectivity is essential for server provisioning.

After the operating system is installed, verify the network interfaces.

### 3.1 Identify Network Interfaces

```bash
ip link show
```

Example output:

```text
1: lo: <LOOPBACK,UP,LOWER_UP>
2: eno1: <BROADCAST,MULTICAST,UP>
3: eno2: <BROADCAST,MULTICAST>
```

### 3.2 Verify IP Configuration

```bash
ip addr show eno1
ip route show
```

Example output:

```text
default via 192.168.10.1 dev eno1

inet 192.168.10.21/24
```

### 3.3 Connectivity Test

```bash
ping -c 4 192.168.10.1
```

A successful response indicates basic IP connectivity
to the target gateway.

## 4. Operating System Provisioning

Linux is commonly used as the operating system for enterprise
infrastructure workloads.

The following example illustrates a basic initial configuration
on a Rocky Linux system.

### 4.1 System Information

```bash
hostnamectl
uname -r
cat /etc/os-release
```

### 4.2 Package Management

```bash
sudo dnf check-update
sudo dnf install -y vim curl wget
```

### 4.3 Service Management

```bash
sudo systemctl status sshd
sudo systemctl enable --now sshd
```

### 4.4 Example JSON Configuration

```json
{
  "hostname": "lab-node-01",
  "environment": "laboratory",
  "operating_system": "Rocky Linux",
  "architecture": "x86_64",
  "provisioning_status": "completed"
}
```

## 5. Operational Verification

A server should not be considered ready merely because it has
successfully booted.

Hardware, operating system and network health should be verified.

| Check | Command / Method | Expected Result |
|---|---|---|
| CPU | `lscpu` | Correct CPU information |
| Memory | `free -h` | Expected capacity |
| Storage | `lsblk` | Expected block devices |
| Network | `ip addr` | Correct IP configuration |
| Routing | `ip route` | Expected gateway |
| Services | `systemctl` | Required services active |
| Logs | `journalctl` | No critical errors |

### 5.1 Example Verification Script

```bash
#!/usr/bin/env bash

echo "=== SYSTEM INFORMATION ==="
hostnamectl

echo "=== CPU ==="
lscpu | grep -E 'Model name|Socket'

echo "=== MEMORY ==="
free -h

echo "=== STORAGE ==="
lsblk

echo "=== NETWORK ==="
ip -brief address

echo "=== FAILED SERVICES ==="
systemctl --failed
```

This script provides a basic system inventory.
It does not replace vendor diagnostics or comprehensive
production readiness checks.

## 6. Architecture Considerations

Bare-metal provisioning is only one part of infrastructure management.

In larger environments, provisioning can be integrated with
automation and infrastructure orchestration systems.

Some relevant technologies include:

- PXE and network boot
- Redfish API
- Ansible
- Terraform
- Kubernetes
- Prometheus

The long-term objective is to make physical infrastructure
repeatable, observable and programmable.

## 7. Findings and Limitations

This laboratory exercise demonstrates the relationship between
physical server installation and operating system configuration.

However, several areas require further investigation:

- Automated hardware discovery
- Firmware lifecycle management
- RAID and storage controller configuration
- Out-of-band management automation
- Automated operating system deployment
- Hardware failure detection

These topics will be explored in subsequent laboratory documents.

## 8. References

1. [DMTF - Redfish Specification](https://www.dmtf.org/standards/redfish)
2. [Rocky Linux Documentation](https://docs.rockylinux.org/)
3. [Ansible Documentation](https://docs.ansible.com/)
4. [Linux Manual Pages](https://man7.org/linux/man-pages/)

---

**DOCUMENT END**

LAB-001 / REVISION 1.0
