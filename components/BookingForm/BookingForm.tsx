"use client";
import {useState,type FormEvent} from "react";
import {useBooking} from "@/hooks/useBooking";
import styles from "./BookingForm.module.css";
type Props={carId:string};
type Values={name:string;email:string;comment:string};
type Errors=Partial<Record<keyof Values,string>>;
const initial:Values={name:"",email:"",comment:""};
const namePattern=/^[\p{L}][\p{L}\s'-]{1,59}$/u;
const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function validate(values:Values):Errors{
 const errors:Errors={};
 if(!namePattern.test(values.name.trim()))errors.name="Enter a valid name (at least 2 characters).";
 if(!emailPattern.test(values.email.trim()))errors.email="Enter a valid email address.";
 if(values.comment.length>500)errors.comment="Keep your message under 500 characters.";
 return errors;
}
export default function BookingForm({carId}:Props){
 const booking=useBooking(carId);const [values,setValues]=useState<Values>(initial);const [errors,setErrors]=useState<Errors>({});const [submitted,setSubmitted]=useState(false);
 function change(field:keyof Values,value:string){const next={...values,[field]:value};setValues(next);if(submitted)setErrors(validate(next));}
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();setSubmitted(true);const nextErrors=validate(values);setErrors(nextErrors);if(Object.keys(nextErrors).length)return;
  try{await booking.mutateAsync({name:values.name.trim(),email:values.email.trim(),...(values.comment.trim()?{comment:values.comment.trim()}:{})});setValues(initial);setErrors({});setSubmitted(false);}catch{/* Error is shown below the form. */}
 }
 const fieldClass=(field:keyof Values)=>errors[field]?`${styles.field} ${styles.invalid}`:styles.field;
 return <section className={styles.formCard} aria-labelledby="booking-title">
  <div className={styles.intro}><span className={styles.eyebrow}>Make it yours</span><h2 className={styles.title} id="booking-title">Request a booking</h2><p className={styles.description}>Leave your details and the rental team will get in touch.</p></div>
  <form className={styles.form} onSubmit={submit} noValidate><div className={styles.fields}>
   <div className={fieldClass("name")}><label className={styles.label} htmlFor="booking-name">Full name</label><input className={styles.input} id="booking-name" name="name" autoComplete="name" placeholder="Your name" value={values.name} onChange={e=>change("name",e.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name?"booking-name-error":undefined} required/>{errors.name&&<p className={styles.errorText} id="booking-name-error">{errors.name}</p>}</div>
   <div className={fieldClass("email")}><label className={styles.label} htmlFor="booking-email">Email address</label><input className={styles.input} type="email" id="booking-email" name="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={e=>change("email",e.target.value)} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email?"booking-email-error":undefined} required/>{errors.email&&<p className={styles.errorText} id="booking-email-error">{errors.email}</p>}</div>
   <div className={fieldClass("comment")}><label className={styles.label} htmlFor="booking-comment">Message <span>(optional)</span></label><textarea className={`${styles.input} ${styles.textarea}`} id="booking-comment" name="comment" placeholder="Tell us anything we should know..." value={values.comment} onChange={e=>change("comment",e.target.value)} aria-invalid={Boolean(errors.comment)} aria-describedby={errors.comment?"booking-comment-error":"booking-comment-count"} maxLength={500}/><div className={styles.fieldFooter}>{errors.comment&&<p className={styles.errorText} id="booking-comment-error">{errors.comment}</p>}<span className={styles.counter} id="booking-comment-count">{values.comment.length}/500</span></div></div>
  </div><button type="submit" className={styles.button} disabled={booking.isPending}>{booking.isPending?"Sending request...":"Send booking request"}</button>{booking.isSuccess&&<p className={styles.success} role="status">Your request was sent successfully. Thank you!</p>}{booking.isError&&<p className={styles.error} role="alert">We could not send your request. Please try again.</p>}</form>
 </section>;
}
