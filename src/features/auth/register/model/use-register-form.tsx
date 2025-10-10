import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";

const registerSchema = z
  .object({
    email: z.email({ error: "Введите email" }),
    password: z
      .string({ error: "Введите пароль" })
      .min(8, { error: "Хотя бы 8 символов" }),
    confirmedPassword: z
      .string({ error: "Введите пароль" })
      .min(8, { error: "Хотя бы 8 символов" }),
  })
  .refine((data) => data.password === data.confirmedPassword, {
    message: "Пароли не совпадают",
    path: ["confirmedPassword"],
  });

export type RegisterType = z.infer<typeof registerSchema>;

export const useRegisterForm = () => {
  const form = useForm({
    resolver: zodResolver(registerSchema),
  });
  return form;
};
