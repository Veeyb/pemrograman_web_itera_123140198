from marshmallow import ValidationError
from pyramid.response import Response
from pyramid.view import view_config

from .schemas import CategorySchema, ProductSchema
from .services import CategoryService, ProductService

category_schema = CategorySchema()
categories_schema = CategorySchema(many=True)
product_schema = ProductSchema()
products_schema = ProductSchema(many=True)


@view_config(route_name="categories_collection", request_method="GET", renderer="json")
def list_categories(request):
    items = CategoryService.get_all(request.dbsession)
    return {"data": categories_schema.dump(items)}


@view_config(route_name="categories_collection", request_method="POST", renderer="json")
def create_category(request):
    try:
        payload = category_schema.load(request.json_body)
    except (ValidationError, ValueError) as err:
        request.response.status = 400
        return {"error": getattr(err, "messages", str(err))}

    item = CategoryService.create(request.dbsession, payload)
    request.response.status = 201
    return {"data": category_schema.dump(item)}


@view_config(route_name="categories_item", request_method="GET", renderer="json")
def get_category(request):
    item = CategoryService.get_by_id(request.dbsession, int(request.matchdict["id"]))
    if not item:
        return Response(json_body={"error": "Category tidak ditemukan"}, status=404)
    return {"data": category_schema.dump(item)}


@view_config(route_name="categories_item", request_method="PUT", renderer="json")
def update_category(request):
    item = CategoryService.get_by_id(request.dbsession, int(request.matchdict["id"]))
    if not item:
        return Response(json_body={"error": "Category tidak ditemukan"}, status=404)

    try:
        payload = category_schema.load(request.json_body, partial=True)
    except (ValidationError, ValueError) as err:
        request.response.status = 400
        return {"error": getattr(err, "messages", str(err))}

    updated = CategoryService.update(request.dbsession, item, payload)
    return {"data": category_schema.dump(updated)}


@view_config(route_name="categories_item", request_method="DELETE", renderer="json")
def delete_category(request):
    item = CategoryService.get_by_id(request.dbsession, int(request.matchdict["id"]))
    if not item:
        return Response(json_body={"error": "Category tidak ditemukan"}, status=404)
    CategoryService.delete(request.dbsession, item)
    return {"message": "Category berhasil dihapus"}


@view_config(route_name="products_collection", request_method="GET", renderer="json")
def list_products(request):
    items = ProductService.get_all(request.dbsession)
    return {"data": products_schema.dump(items)}


@view_config(route_name="products_collection", request_method="POST", renderer="json")
def create_product(request):
    try:
        payload = product_schema.load(request.json_body)
        item = ProductService.create(request.dbsession, payload)
    except ValidationError as err:
        request.response.status = 400
        return {"error": err.messages}
    except ValueError as err:
        request.response.status = 400
        return {"error": str(err)}

    request.response.status = 201
    return {"data": product_schema.dump(item)}


@view_config(route_name="products_item", request_method="GET", renderer="json")
def get_product(request):
    item = ProductService.get_by_id(request.dbsession, int(request.matchdict["id"]))
    if not item:
        return Response(json_body={"error": "Product tidak ditemukan"}, status=404)
    return {"data": product_schema.dump(item)}


@view_config(route_name="products_item", request_method="PUT", renderer="json")
def update_product(request):
    item = ProductService.get_by_id(request.dbsession, int(request.matchdict["id"]))
    if not item:
        return Response(json_body={"error": "Product tidak ditemukan"}, status=404)

    try:
        payload = product_schema.load(request.json_body, partial=True)
        updated = ProductService.update(request.dbsession, item, payload)
    except ValidationError as err:
        request.response.status = 400
        return {"error": err.messages}
    except ValueError as err:
        request.response.status = 400
        return {"error": str(err)}

    return {"data": product_schema.dump(updated)}


@view_config(route_name="products_item", request_method="DELETE", renderer="json")
def delete_product(request):
    item = ProductService.get_by_id(request.dbsession, int(request.matchdict["id"]))
    if not item:
        return Response(json_body={"error": "Product tidak ditemukan"}, status=404)
    ProductService.delete(request.dbsession, item)
    return {"message": "Product berhasil dihapus"}
