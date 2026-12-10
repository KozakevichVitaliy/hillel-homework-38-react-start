import { Controller, useForm } from "react-hook-form"
import * as z from "zod"; 
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "../../components/Input/Input";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name is required" }),
  email: z.email({ message: "Invalid email address" }),
  message: z.string().min(5, { message: "Minimum 5 characters required" }),
});


const ContactUs = () => {
  const { control,  formState: { disabled, errors }, handleSubmit } = useForm({
    defaultValues: {
      name: "Neo",
      email: "",
      message: ""
    },
    resolver: zodResolver(formSchema),
    mode: "onBlur"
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
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <Input
                  type="text"
                  placeholder="Name"
                  {...field}
                />
              )}
            />
            {/* <input placeholder="Name" {...register("name")} /> */}
          </div>
          <div className="form-group">
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <Input
                  type="email"
                  placeholder="Email"
                  {...field}
                />
              )}
            />
            {errors.email && <p className="error">{errors.email.message}</p>}
          </div>
          <div className="form-group">
            <Controller
              name="message"
              control={control}
              render={({ field }) => (
                <Input
                  type="textarea"
                  placeholder="Message"
                  {...field}
                />
              )}
            />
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