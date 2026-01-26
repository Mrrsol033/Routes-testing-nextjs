"use client";

import { useForm } from "react-hook-form";
import { Button } from "./ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

const formSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type LoginFormData = z.infer<typeof formSchema>;

export default function LoginForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(formSchema),
  });

  function onSubmit(data: LoginFormData) {
    console.log("login clicked", data);
    router.push("/");
  }

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>
          Enter your email below to login
        </CardDescription>

        <CardAction>
          <Button
            variant="link"
            onClick={() => router.push("/login?register=true")}
          >
            Sign Up
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
          <div className="grid gap-2">
            <Label>Email</Label>
            <Input {...register("email")} placeholder="example@gmail.com"/>
            <p className="text-red-500">{errors.email?.message}</p>
          </div>

          <div className="grid gap-2">
            <Label>Password</Label>
            <Input type="password" {...register("password")} placeholder="***********"/>
            <p className="text-red-500">{errors.password?.message}</p>
          </div>

          <Button type="submit">Login</Button>
        </form>
      </CardContent>
    </Card>
  );
}
