import { ControlButtons } from "@point_of_sale/app/screens/product_screen/control_buttons/control_buttons";
import { patch } from "@web/core/utils/patch";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { _t } from "@web/core/l10n/translation";
import { ConfirmationDialog } from "@web/core/confirmation_dialog/confirmation_dialog";

patch(ControlButtons.prototype, {
    setup() {
        super.setup();
        this.pos = usePos();
    },
    async onDeleteAll() {
        const order = this.pos.get_order();
        if (!order || !order.get_orderlines().length) {
            return;
        }

        await this.pos.requireAuthentication(async () => {
            this.env.services.dialog.add(ConfirmationDialog, {
                title: _t("Delete All Items?"),
                body: _t("Are you sure you want to delete all items from your cart?"),
                confirm: () => {
                    try {
                        this.pos._qtyModeAuthorized = true;

                        const linesToRemove = [...order.get_orderlines()];
                        linesToRemove.forEach(line => {
                            if (line.get_product()) {
                                order.removeOrderline(line);
                            }
                        });
                    } catch (e) {
                        console.error("Mass deletion error:", e.message);
                    } finally {
                        this.pos._qtyModeAuthorized = false;
                    }
                },
                cancel: () => {},
            });
        }, _t("Delete All"));
    }
});