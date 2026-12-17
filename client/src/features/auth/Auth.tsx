import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

const apiURL = import.meta.env.VITE_SERVER_API_URL;

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "@/components/ui/avatar";
import { useNavigate } from "react-router-dom";

function Auth() {
  const [step, setStep] = useState(1);

  const [error, setError] = useState();
  const navigate = useNavigate();

  // Helper Functions

  const nextStep = () => setStep(step + 1);

  const backStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  // Schemas of rules:
  const registerSchema = z.object({
    name: z.string(),
    lastname: z.string(),
    email: z.string(),
    password: z.string(),
    confirmPassword: z.string(),
  });

  const loginSchema = z.object({
    email: z.string(),
    password: z.string(),
  });

  // Asign each form a schema
  const registerForm = useForm({ resolver: zodResolver(registerSchema) });
  const loginForm = useForm({ resolver: zodResolver(loginSchema) });

  // Assign to each form their field, btns, errors.
  const {
    register: loginField,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors },
  } = loginForm;

  const {
    register: registerField,
    handleSubmit: handleRegisterSubmit,
    formState: { errors: registerErrors },
  } = registerForm;

  const sendFormLogin = async () => {
    setError(undefined);
    
    const formData = loginForm.getValues();

    console.log(formData);

    try {
      const response = await fetch(`${apiURL}/api/v1/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
                    email: formData.email,
          password: formData.password,

        }),
      });

      const text = await response.text();
      const data = text ? JSON.parse(text) : null;

      if (!response.ok) {
        throw (
          data || {
            message: "Login failed",
          }
        );
      }

      const token = data.token;

      if (!token) {
        throw new Error("The server did not return a token");
      }

      navigate("/home");
      localStorage.setItem("token", token);
    } catch (error) {
      setError(error);
      console.error(error);
    }
  };

  const sendFormRegister = async () => {
    setError(undefined);

    const formData = registerForm.getValues();
    console.log(formData);

    try {
      const response = await fetch(`${apiURL}/api/v1/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          lastname: formData.lastname,
          email: formData.email,
          password: formData.password,
        }),
      });

      const text = await response.text();
      const data = text ? JSON.parse(text) : null;

      if (!response.ok) {
        throw (
          data || {
            message: "Registration failed",
          }
        );
      }

      setStep(1);
    } catch (error) {
      setError(error);
      console.error(error);
    }
  };



  return (
    <div className="flex min-h-dvh flex-col ">
      {/* Hero */}
      <section className="mb-3 bg-foreground text-background rounded-b-4xl border-b-4 border-b-[#000000] relative overflow-hidden">
        <video
          src="/video/bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute w-full h-full object-cover opacity-30"
        ></video>

        <div className="p-8 ">
          <header className="flex justify-between mb-6">
            <h1>Svetlane</h1>
          </header>

          <h2 className="text-4xl font-bold mb-6 tracking-tighter">
            Feel yourself confident <br />{" "}
            <span className="text-terciary">what your learning.</span>{" "}
          </h2>

          <div className="flex gap-2 items-center">
            <AvatarGroup className="flex">
              <Avatar>
                <AvatarImage src="./img/user1.png" alt="@shadcn" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarImage src="./img/user2.png" alt="@maxleiter" />
                <AvatarFallback>LR</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarImage src="./img/user3.png" alt="@evilrabbit" />
                <AvatarFallback>ER</AvatarFallback>
              </Avatar>
            </AvatarGroup>

            <span className="text-sm">
              +729 people feel confident at speaking.
            </span>
          </div>
        </div>
      </section>

      {/* Form */}
      <div className="m-3">
        {/* Login */}
        {step == 1 && (
          <div>
            <form onSubmit={handleLoginSubmit(sendFormLogin)} className="mb-3">
              <Card>
                <CardHeader>
                  <CardTitle>I was waiting you.</CardTitle>
                  <CardDescription>
                    Let's continue with this aventure.
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex flex-col gap-6">
                    <div className="grid gap-2">
                      <Label>Email</Label>
                      <Input
                        type="text"
                        placeholder="jane@example.com"
                        {...loginField("email")}
                      />
                      {loginErrors.email && <p>Mensaje de error</p>}
                    </div>

                    <div className="grid gap-2">
                      <div className="flex justify-between items-center">
                        <Label>Password</Label>
                        <a href="">Forgot your password?</a>
                      </div>
                      <Input
                        type="text"
                        placeholder="***********"
                        {...loginField("password")}
                      />
                      {loginErrors.password && <p>Mensaje de error</p>}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                  <Button type="submit" size="lg" className={"w-full"}>
                    Login
                  </Button>
                </CardFooter>
              </Card>
            </form>

            <section className="flex flex-col text-center gap-3">
              <span>Or continue with</span>

              <section className="flex gap-2">
                <Button variant="secondary" className={"flex-1"}>
                  <img src="/icons/google.svg" alt="" className="h-6" />
                </Button>
                <Button variant="secondary" className={"flex-1"}>
                  <img src="/icons/apple.svg" alt="" className="h-6" />
                </Button>
              </section>

              <p>
                Don't you have an account?{" "}
                <b onClick={nextStep}>Register</b>{" "}
              </p>
            </section>
          </div>
        )}

        {/* Register */}
        {step == 2 && (
          <div>
            <form
              onSubmit={handleRegisterSubmit(sendFormRegister)}
              className="mb-3"
            >
              <Card className="pt-0">
                <CardHeader>
                  <CardTitle>Starts the Adventure.</CardTitle>
                  <CardDescription>French, Spanish, English...</CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex flex-col gap-6">
                    <div className="flex gap-4">
                      <div className="grid gap-2">
                        <Label>Name</Label>
                        <Input
                          type="text"
                          placeholder="Jane"
                          {...registerField("name")}
                        />
                        {registerErrors.email && <p>Mensaje de error</p>}
                      </div>

                      <div className="grid gap-2">
                        <Label>Lastname</Label>
                        <Input
                          type="text"
                          placeholder="Ross"
                          {...registerField("lastname")}
                        />
                        {registerErrors.email && <p>Mensaje de error</p>}
                      </div>
                    </div>

                    <div className="grid gap-2">
                      <Label>Email</Label>
                      <Input
                        type="text"
                        placeholder="jane@example.com"
                        {...registerField("email")}
                      />
                      {registerErrors.email && <p>Mensaje de error</p>}
                    </div>

                    <div className="grid gap-2">
                      <div className="flex justify-between items-center">
                        <Label>Password</Label>
                      </div>
                      <Input
                        type="text"
                        placeholder="***********"
                        {...registerField("password")}
                      />
                      {registerErrors.password && <p>Mensaje de error</p>}
                    </div>

                    <div className="grid gap-2">
                      <div className="flex justify-between items-center">
                        <Label>Confirm Password</Label>
                      </div>
                      <Input
                        type="text"
                        placeholder="***********"
                        {...registerField("confirmPassword")}
                      />
                      {registerErrors.password && <p>Mensaje de error</p>}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                  <Button type="submit" size="lg" className={"w-full"}>
                    Register
                  </Button>
                </CardFooter>
              </Card>
            </form>

            <section className="flex flex-col text-center gap-3">
              <span>Or continue with</span>

              <section className="flex gap-2">
                <Button variant="secondary" className={"flex-1"}>
                  <img src="/icons/google.svg" alt="" className="h-6" />
                </Button>
                <Button variant="secondary" className={"flex-1"}>
                  <img src="/icons/apple.svg" alt="" className="h-6" />
                </Button>
              </section>

              <p>
                Don't you have an account? <b onClick={backStep}>Login</b>{" "}
              </p>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}

export default Auth;
