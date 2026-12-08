from setuptools import find_packages, setup

setup(
    name="pyramid_toko",
    version="0.1.0",
    packages=find_packages(),
    include_package_data=True,
    entry_points={
        "paste.app_factory": [
            "main = pyramid_toko:main",
        ],
    },
)
