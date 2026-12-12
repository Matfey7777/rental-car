import type { Car } from "@/lib/api";
import {formatCarType,formatLocation,formatMileage,formatRentalPrice} from "@/lib/format";
import styles from "./CarInfo.module.css";
type IconName="calendar-icon"|"car-icon"|"fuel-icon"|"settings-icon"|"road"|"check-icon";
function Icon({name}:{name:IconName}){return <svg className={styles.icon} aria-hidden="true" focusable="false"><use href={`/symbol-defs.svg#icon-${name}`}/></svg>}
function InfoSection({title,items}:{title:string;items:{icon:IconName;text:string}[]}) {
  if(!items.length)return null;
  return <section className={styles.section}><h2>{title}</h2><ul>{items.map((item,index)=><li key={`${item.text}-${index}`}><Icon name={item.icon}/><span>{item.text}</span></li>)}</ul></section>;
}
export default function CarInfo({car}:{car:Car}){
  return <article className={styles.card}><header className={styles.header}><span className={styles.stock}>Vehicle details</span><h1>{car.brand} {car.model}, {car.year}</h1><p className={styles.location}><span className={styles.pin} aria-hidden="true">⌖</span><span>{formatLocation(car.location.city,car.location.country)}</span></p><strong className={styles.price}>{formatRentalPrice(car.rentalPrice)} <small>/ hour</small></strong></header>
    <p className={styles.description}>{car.description}</p><div className={styles.sections}>
      <InfoSection title="Rental conditions" items={car.rentalConditions.map(text=>({icon:"check-icon",text}))}/>
      <InfoSection title="Car specifications" items={[{icon:"calendar-icon",text:`Year: ${car.year}`},{icon:"car-icon",text:`Type: ${formatCarType(car.type)}`},{icon:"fuel-icon",text:`Fuel consumption: ${car.fuelConsumption}`},{icon:"settings-icon",text:`Engine: ${car.engine}`},{icon:"road",text:`Mileage: ${formatMileage(car.mileage)} km`}]}/>
      <InfoSection title="Features" items={car.features.map(text=>({icon:"check-icon",text}))}/>
    </div>
  </article>;
}
