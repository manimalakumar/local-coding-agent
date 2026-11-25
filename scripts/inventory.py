"""Print a shareable hardware inventory without hostnames, usernames or serials."""
import json
import platform
from pathlib import Path
import shutil
import subprocess


def command(args):
    try:
        r = subprocess.run(args, capture_output=True, text=True, timeout=15, check=False)
        return r.stdout.strip() if r.returncode == 0 else None
    except (OSError, subprocess.TimeoutExpired):
        return None


def inventory():
    result = {'os': platform.system(), 'release': platform.release(),
              'architecture': platform.machine()}
    if platform.system() == 'Darwin':
        result['os_version'] = platform.mac_ver()[0]
        result['cpu'] = command(['sysctl', '-n', 'machdep.cpu.brand_string'])
        result['cpu_cores'] = command(['sysctl', '-n', 'hw.ncpu'])
        result['ram_bytes'] = command(['sysctl', '-n', 'hw.memsize'])
        result['memory_note'] = 'Apple Silicon uses shared CPU/GPU memory; no dedicated VRAM size inferred.'
    elif platform.system() == 'Linux':
        release = Path('/etc/os-release')
        if release.exists():
            result['os_version'] = next((x.split('=',1)[1].strip('"') for x in release.read_text().splitlines()
                                         if x.startswith('PRETTY_NAME=')), None)
        cpu = Path('/proc/cpuinfo')
        if cpu.exists():
            result['cpu'] = next((x.split(':',1)[1].strip() for x in cpu.read_text().splitlines()
                                  if x.startswith('model name')), None)
        mem = Path('/proc/meminfo')
        if mem.exists():
            result['ram_kib'] = next((x.split(':',1)[1].strip() for x in mem.read_text().splitlines()
                                      if x.startswith('MemTotal:')), None)
    disk = shutil.disk_usage(Path.cwd())
    result['project_disk_gib'] = {k: round(getattr(disk,k)/2**30,1) for k in ['total','used','free']}
    result['nvidia_gpus'] = command(['nvidia-smi','--query-gpu=name,memory.total,driver_version',
                                      '--format=csv,noheader'])
    result['tool_versions'] = {name: command([name, '--version']) for name in
                               ['python3','node','npm','git','docker','podman','ollama','openshell']
                               if shutil.which(name)}
    return result


if __name__ == '__main__':
    print(json.dumps(inventory(), indent=2))
