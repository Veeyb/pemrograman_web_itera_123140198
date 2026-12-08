import pytest
from webtest import TestApp

from pyramid_toko import main


@pytest.fixture
def testapp():
    app = main({}, **{"sqlalchemy.url": "sqlite:///:memory:"})
    return TestApp(app)


def test_categories_crud(testapp):
    # Create
    res = testapp.post_json(
        "/api/categories",
        {"name": "Elektronik", "description": "Perangkat elektronik"},
        status=201,
    )
    cat_id = res.json["data"]["id"]
    assert res.json["data"]["name"] == "Elektronik"

    # Read All
    res = testapp.get("/api/categories", status=200)
    assert len(res.json["data"]) == 1

    # Read Detail
    res = testapp.get(f"/api/categories/{cat_id}", status=200)
    assert res.json["data"]["name"] == "Elektronik"

    # Update
    res = testapp.put_json(
        f"/api/categories/{cat_id}",
        {"name": "Elektronik Rumah"},
        status=200,
    )
    assert res.json["data"]["name"] == "Elektronik Rumah"

    # Delete
    testapp.delete(f"/api/categories/{cat_id}", status=200)
    testapp.get(f"/api/categories/{cat_id}", status=404)


def test_products_crud(testapp):
    cat = testapp.post_json("/api/categories", {"name": "Buku"}, status=201).json["data"]

    # Create Product
    res = testapp.post_json(
        "/api/products",
        {"name": "Clean Code", "price": 150000, "stock": 10, "category_id": cat["id"]},
        status=201,
    )
    prod_id = res.json["data"]["id"]
    assert res.json["data"]["category_name"] == "Buku"

    # Read All
    res = testapp.get("/api/products", status=200)
    assert len(res.json["data"]) == 1

    # Update
    res = testapp.put_json(f"/api/products/{prod_id}", {"stock": 5}, status=200)
    assert res.json["data"]["stock"] == 5

    # Delete
    testapp.delete(f"/api/products/{prod_id}", status=200)
    testapp.get(f"/api/products/{prod_id}", status=404)
