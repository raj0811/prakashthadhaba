import Image from "next/image";
import type { MenuItem } from "@/data/menu";
import { rupees } from "@/lib/currency";
import { AddControl, VegMark } from "./AddControl";

export function MenuItemRow({ item }: { item: MenuItem }) {
  return (
    <li className={`row${item.available ? "" : " off"}`}>
      {item.image && <Image className="thumb" src={item.image} alt="" width={72} height={72} />}
      <div className="row-text">
        <div className="row-head">
          <h3><VegMark veg={item.veg} />{item.name}</h3>
          <span className="leader" aria-hidden="true" />
          <span className="price">{rupees(item.price)}</span>
        </div>
        {item.description && <p>{item.description}</p>}
      </div>
      <div className="row-add"><AddControl item={item} /></div>
    </li>
  );
}
