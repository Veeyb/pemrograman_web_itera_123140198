import os
from dotenv import load_dotenv
from pyramid.config import Configurator
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from .models import Base

load_dotenv()


def get_db_session(request):
    session = request.registry.db_session_factory()

    def cleanup(req):
        session.close()

    request.add_finished_callback(cleanup)
    return session


def main(global_config, **settings):
    db_url = os.getenv("DATABASE_URL") or settings.get("sqlalchemy.url", "sqlite:///toko.db")
    engine = create_engine(db_url)
    Base.metadata.create_all(engine)
    session_factory = sessionmaker(bind=engine)

    config = Configurator(settings=settings)
    config.registry.db_session_factory = session_factory
    config.add_request_method(get_db_session, "dbsession", reify=True)

    config.include(".routes")
    config.scan(".views")
    return config.make_wsgi_app()
