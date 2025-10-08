import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";

const loginFormSchema = z.object({
  email: z.email({ error: "Необходимо ввести email" }),
  password: z
    .string({
      error: "Необходимо ввести пароль",
    })
    .min(8, { error: "Пароль не может быть короче 8 символов" }),
});
export type LoginType = z.infer<typeof loginFormSchema>;

export const useLoginForm = () => {
  const form = useForm({
    resolver: zodResolver(loginFormSchema),
  });
  return form;
};
