import z, { success } from "zod";

// data can come from any where
const formData = {
  name: "Naims",
  age: 20,
  email: "naimsorker6@gmail.com",
  isActive: true,
  //   status: "pending",
  password: "12345678Nn",
  website: "https://naimsorker.com",
  salary: 50000,
  skills: ["TypeScript", "Node.js"],
};

export const UserSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name cann't be more than 50 characters"),

  age: z.number().min(18, "Must be at least 18 years old"),

  email: z.email(),

  isActive: z.boolean(),

  status: z.enum(["pending", "approved", "rejected"]).default("rejected"),

  password: z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/, {
    message:
      "Password must be at least 8 characters and contain an uppercase letter, lowercase letter, and number",
  }),

  website: z.url(),
  salary: z.number().positive(),
  skills: z.array(z.string()).min(1),
});

const loginSchema = z.object({
  email: z.email(),
  password: z.string(),
});

type User2 = {
    name: string
}

type User = z.infer<typeof UserSchema>


const result = UserSchema.safeParse(formData);

console.log(result);

if (!result.success) {
  console.log("YOUR SCHEMA IS NOT PASSED");
} else {
  console.log("YOU PASSED SCHEMA EXAM");
}
