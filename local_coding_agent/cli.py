"""Command-line live controls. Importing it performs no inference."""
import argparse
from pathlib import Path
from .runtime import ROOT,run_session,freeze_attempt


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('phase',choices=['coding','review'])
    parser.add_argument('--attempt',required=True)
    parser.add_argument('--confirm',required=True)
    args=parser.parse_args()
    if args.confirm!=args.attempt:raise SystemExit('Confirmation must exactly match the displayed attempt ID.')
    if Path(args.attempt).name!=args.attempt:raise SystemExit('Invalid attempt ID')
    attempt=ROOT/'.local/attempts'/args.attempt
    if args.phase=='coding':
        freeze_attempt(attempt)
        run_session(attempt,'coding')
    else:run_session(attempt,'review',attempt/'submitted-source',attempt/'handoff')
    print(args.phase+' session captured: '+args.attempt)


if __name__=='__main__':main()
