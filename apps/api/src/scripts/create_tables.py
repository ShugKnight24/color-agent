"""Create all database tables.

Usage:
    cd apps/api
    PYTHONPATH=src/api python -m scripts.create_tables
"""

import asyncio
import sys
from pathlib import Path

sys.path.append(str(Path(__file__).parent.parent / "api"))

# Import all models so they register with the ORM metadata
import domain.associations  # noqa: F401
from domain.analogous.models import Analogous  # noqa: F401
from domain.locale.models import Locale  # noqa: F401
from domain.product.models import Product  # noqa: F401
from domain.product_line.models import ProductLine  # noqa: F401
from domain.product_swatch.models import ProductSwatch  # noqa: F401
from domain.product_variant.models import ProductVariant  # noqa: F401
from domain.tag.models import Tag  # noqa: F401
from domain.tier.models import Tier  # noqa: F401
from domain.user.models import User  # noqa: F401
from domain.vendor.models import Vendor  # noqa: F401

from core.database import DB


async def create_tables() -> None:
    """Create all tables in the database."""
    db = DB.instance()
    await db.create_all()
    await db.engine.dispose()
    print("All tables created successfully.")


if __name__ == "__main__":
    asyncio.run(create_tables())
