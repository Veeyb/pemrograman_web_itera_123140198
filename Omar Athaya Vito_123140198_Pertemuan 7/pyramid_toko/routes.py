def includeme(config):
    config.add_route("categories_collection", "/api/categories")
    config.add_route("categories_item", "/api/categories/{id}")
    config.add_route("products_collection", "/api/products")
    config.add_route("products_item", "/api/products/{id}")
