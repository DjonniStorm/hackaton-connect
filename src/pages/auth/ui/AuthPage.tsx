"use client";

import { LoginForm } from "@/features/auth/login/form";
import { RegisterForm } from "@/features/auth/register";
import { Button } from "@/shared/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/shared/components/ui/tabs";
import Link from "next/link";
import { useState } from "react";

const AuthPage = () => {
  const [activeTab, setActiveTab] = useState(() => "login");
  return (
    <Tabs
      defaultValue="login"
      className="w-[400px] z-10 bg-gray-50 dark:bg-gray-900 p-10 shadow-2xl rounded-2xl"
      onValueChange={setActiveTab}
      value={activeTab}
    >
      <TabsList>
        <TabsTrigger value="login">вход</TabsTrigger>
        <TabsTrigger value="register">регистрация</TabsTrigger>
      </TabsList>
      <TabsContent value="login">
        <LoginForm />
      </TabsContent>
      <TabsContent value="register">
        <RegisterForm />
      </TabsContent>
      <div>
        {activeTab === "login" && (
          <div className="flex flex-col items-center">
            <div>
              <p>Вы здесь впервые?</p>
            </div>
            <Button
              className="text-center"
              variant={"link"}
              onClick={() => setActiveTab("register")}
            >
              Зарегистрироваться!
            </Button>
          </div>
        )}
        {activeTab === "register" && (
          <div className="flex flex-col items-center">
            <div>
              <p className="text-center">Вы уже с нами? </p>
            </div>
            <Button variant={"link"} onClick={() => setActiveTab("login")}>
              Войти!
            </Button>
          </div>
        )}
      </div>
    </Tabs>
  );
};

AuthPage.displayName = "AuthPage";

export { AuthPage };
