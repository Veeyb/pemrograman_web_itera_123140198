from sqlalchemy.orm import Session

from .models import Category, Product


class CategoryService:
    @staticmethod
    def get_all(db: Session):
        return db.query(Category).all()

    @staticmethod
    def get_by_id(db: Session, category_id: int):
        return db.query(Category).filter(Category.id == category_id).first()

    @staticmethod
    def create(db: Session, data: dict):
        category = Category(**data)
        db.add(category)
        db.commit()
        db.refresh(category)
        return category

    @staticmethod
    def update(db: Session, category: Category, data: dict):
        for key, value in data.items():
            setattr(category, key, value)
        db.commit()
        db.refresh(category)
        return category

    @staticmethod
    def delete(db: Session, category: Category):
        db.delete(category)
        db.commit()


class ProductService:
    @staticmethod
    def get_all(db: Session):
        return db.query(Product).all()

    @staticmethod
    def get_by_id(db: Session, product_id: int):
        return db.query(Product).filter(Product.id == product_id).first()

    @staticmethod
    def create(db: Session, data: dict):
        category = CategoryService.get_by_id(db, data["category_id"])
        if not category:
            raise ValueError(f"Category dengan id {data['category_id']} tidak ditemukan.")
        product = Product(**data)
        db.add(product)
        db.commit()
        db.refresh(product)
        return product

    @staticmethod
    def update(db: Session, product: Product, data: dict):
        if "category_id" in data:
            category = CategoryService.get_by_id(db, data["category_id"])
            if not category:
                raise ValueError(f"Category dengan id {data['category_id']} tidak ditemukan.")
        for key, value in data.items():
            setattr(product, key, value)
        db.commit()
        db.refresh(product)
        return product

    @staticmethod
    def delete(db: Session, product: Product):
        db.delete(product)
        db.commit()
