
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const studentSchema = z.object({

  name: z.string()
    .min(3, "Name must be at least 3 characters"),
    
  email: z.string()
    .min(1, "Email is required")
    .email("Enter a valid email address"),

  age: z.coerce.number()
    .min(1, "Age must be a valid number")
    .max(100, "Enter a valid age"),

  phone: z.string()
    .regex(/^[0-9]{10}$/, "Enter a valid 10-digit phone number"),

  password: z.string()
    .min(8, "Password must be at least 8 characters")

});

function FormComponent() {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(studentSchema)
  });

  const onSubmit = (data) => console.log(data);

  return (
    <>
      <h1>Student Registration</h1>

      <form onSubmit={handleSubmit(onSubmit)}>

        <label htmlFor="name">Name:</label>
        <input
          id="name"
          placeholder="Enter your full name"
          {...register("name")}
        />
        <p>{errors.name?.message}</p>

        <label htmlFor="email">Email:</label>
        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          {...register("email")}
        />
        <p>{errors.email?.message}</p>

        <label htmlFor="age">Age:</label>
        <input
          id="age"
          type="number"
          placeholder="Enter your age"
          {...register("age")}
        />
        <p>{errors.age?.message}</p>

        <label htmlFor="phone">Phone:</label>
        <input
          id="phone"
          {...register("phone")}
          placeholder="Enter phone number"
        />
        <p>{errors.phone?.message}</p>

        <label htmlFor="password">Password:</label>
        <input
          id="password"
          type="password"
          {...register("password")}
        />
        <p>{errors.password?.message}</p>

        <button type="submit">Submit</button>

      </form>
    </>
  );
}

export default FormComponent;
