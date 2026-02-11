{
    "name": "Remove Order Line In POS",
    "author": "Storrd",
    "version": "18.0.0.0.0",
    "category": "Point of Sale",
    "summary": """
        Quickly manage order lines in POS with a one-click remove option.
    """,
    "depends": [
        "point_of_sale",
        "if_pos_customizations",
    ],
    "assets": {
        "point_of_sale._assets_pos": [
            "storrd_pos_delete_order_lines/static/src/css/button.css",
            "storrd_pos_delete_order_lines/static/src/app/control_buttons/control_buttons.js",
            "storrd_pos_delete_order_lines/static/src/app/control_buttons/control_buttons.xml",
            "storrd_pos_delete_order_lines/static/src/app/screens/product_screen/product_screen.js",
            "storrd_pos_delete_order_lines/static/src/app/screens/product_screen/product_screen.xml",
        ],
    },
    "license": "LGPL-3",
    "installable": True,
    "application": False,
    "auto_install": False,
}
