from marshmallow import Schema, fields, validate


class CategorySchema(Schema):
    id = fields.Int(dump_only=True)
    name = fields.Str(required=True, validate=validate.Length(min=2, max=100))
    description = fields.Str(load_default=None, allow_none=True)


class ProductSchema(Schema):
    id = fields.Int(dump_only=True)
    name = fields.Str(required=True, validate=validate.Length(min=2, max=150))
    price = fields.Float(required=True, validate=validate.Range(min=0))
    stock = fields.Int(load_default=0, validate=validate.Range(min=0))
    category_id = fields.Int(required=True)
    category_name = fields.Method("get_category_name", dump_only=True)

    def get_category_name(self, obj):
        return obj.category.name if obj.category else None
