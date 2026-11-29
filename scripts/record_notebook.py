"""Saved outputs must come from the notebook execution being presented."""
if __name__=='__main__':
    raise SystemExit('Run the primary notebook interactively and save its fresh outputs. Validate and audit before publishing. scripts/validate_notebook.py --execute writes a new separate execution under .local; it never replaces primary outputs automatically.')
