"""Script to set up the database and import data.

Usage:
    cd apps/api
    PYTHONPATH=src/api python -m scripts.setup_and_import [path/to/data.json]
"""

import asyncio
import logging
import sys
from pathlib import Path

sys.path.append(str(Path(__file__).parent.parent))

from scripts.create_tables import create_tables
from scripts.import_data import import_data, setup_and_import as _load_and_import

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


async def setup_and_import() -> None:
    """Set up database tables and import data."""
    await create_tables()
    await _load_and_import()


if __name__ == "__main__":
    asyncio.run(setup_and_import())
