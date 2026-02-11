import { Orderline } from "@point_of_sale/app/generic_components/orderline/orderline";
import { patch } from "@web/core/utils/patch";
import { usePos } from "@point_of_sale/app/store/pos_hook";
import { _t } from "@web/core/l10n/translation";

patch(Orderline.prototype, {
    setup() {
        super.setup();
        this.pos = usePos();
    },
    async delete_line(ev) {
        const propsLine = this.props.line;
        if (!propsLine) return;

        await this.pos.requireAuthentication(async () => {
            const order = this.pos.get_order();
            const line = order.get_orderlines().find(l => l.product_id.display_name === propsLine.productName);

            if (line) {
                try {
                    this.pos._qtyModeAuthorized = true;
                    order.removeOrderline(line);
                } catch (e) {
                    console.error("Individual delete failed:", e.message);
                } finally {
                    this.pos._qtyModeAuthorized = false;
                }
            } else {
                console.error("Target line not found in store");
            }
        }, _t("Delete Item"));
    }
});