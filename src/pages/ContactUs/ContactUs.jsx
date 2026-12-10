import { useForm } from "react-hook-form"
import * as z from "zod"; 
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name is required" }),
  email: z.string().email({ message: "Invalid email address" }),
  message: z.string().min(5, { message: "Minimum 5 characters required" }),
});


const ContactUs = () => {
  const { register, formState: { disabled }, handleSubmit } = useForm({
    resolver: zodResolver(formSchema)
  });

  const onSubmitForm = (data) => {
    console.log(data)
  }

  return (
    <div className="page">
      <h2 className="page-title">Contact Us</h2>
      <div className="form-wrapper">
        <form onSubmit={handleSubmit(onSubmitForm)}>
          <div className="form-group">
            <input placeholder="Name" {...register("name")} />
          </div>
          <div className="form-group">
            <input placeholder="Email" {...register("email")} />
          </div>
          <div className="form-group">
            <textarea placeholder="Message" {...register("message")} />
          </div>
          <button type="submit" disabled={disabled}>
            Send Message
          </button>
        </form>
      </div>
    </div>
    
  )
}

export default ContactUs