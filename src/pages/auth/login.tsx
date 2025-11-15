import { LoginForm } from "@/components/login-form";

const login = () => {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10 bg-[#0A0A0A]">
      <div className="w-full max-w-sm">
        <LoginForm />
      </div>
    </div>
  );
};

export default login;
