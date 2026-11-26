"""Prepare a local NVIDIA configuration after the operator qualifies a model; no inference."""
import argparse
from pathlib import Path
import sys
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT))
from scripts.inventory import inventory
from local_coding_agent.runtime import model_metadata,write

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--model',required=True);parser.add_argument('--context',type=int,default=16384)
    parser.add_argument('--thinking',choices=['omit','true','false','low','medium','high'],default='omit')
    args=parser.parse_args();hardware=inventory()
    if hardware['os']!='Linux' or not hardware.get('nvidia_gpus'):raise SystemExit('Run directly on the intended Linux NVIDIA host with a working nvidia-smi.')
    metadata=model_metadata(args.model)
    thinking={'true':True,'false':False}.get(args.thinking,args.thinking)
    config={'model':args.model,'runtime':'Ollama','endpoint':'http://127.0.0.1:11434',
        'task_version':'recharts6075-hover-click-v2','preparation_variant':json.loads((ROOT/'task/definition.json').read_text()).get('preparation_variant','unassisted'),'context_tokens':args.context,'image':'local-coding-agent:0.12.0',
        'hardware':hardware['nvidia_gpus']+' / '+str(hardware.get('os_version')),
        'hardware_inventory':hardware,
        'coding':{'calls':96,'output_tokens':96000,'response_tokens':4096,'seconds':2400,'tool_seconds':180},
        'review':{'calls':32,'output_tokens':32000,'response_tokens':4096,'seconds':1200,'tool_seconds':180}}
    if args.thinking!='omit':config['thinking']=thinking
    destination=ROOT/'.local/configs/nvidia.json'
    if destination.exists():raise SystemExit('Configuration exists; preserve it and choose a new version explicitly before replacing it.')
    write(destination,config);write(ROOT/'.local/configs/nvidia-model.json',metadata)
    print('Prepared .local/configs/nvidia.json; model digest '+metadata['digest'])
    print('No inference executed. Tool use, fit, GPU activity, browser and boundary qualification are still required before a measured attempt.')
