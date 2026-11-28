/**
 * Component: Login Page
 * Design system: IBM Carbon Design System
 * Variants: default
 * Usage: full-page sign-in screen. Top bar with product name, a narrow sign-in
 * column (email, password, remember me, alternative logins) on the left and an
 * illustration area on the right. Composes Input, Checkbox and Button.
 * Pass `onSubmit` to receive credentials, `onAlternativeLogin` for the Azure /
 * GitHub buttons, and `illustration` to fill the right-hand area.
 */
import { useState, type FormEvent, type ReactNode } from "react";
import { Button } from "../../buttons/react/button";
import { Checkbox } from "../../checkbox/react/checkbox";
import { Input } from "../../inputs/react/input";
import { AzureIcon } from "../../icons/react/azure-icon";
import { GithubIcon } from "../../icons/react/github-icon";
import { MenuIcon } from "../../icons/react/menu-icon";
import { ArrowRightIcon } from "../../icons/react/arrow-right-icon";

export type AlternativeLoginProvider = "azure" | "github";

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginPageProps {
  productName?: string;
  forgotPasswordHref?: string;
  createAccountHref?: string;
  helpDeskHref?: string;
  illustration?: ReactNode;
  onSubmit?: (credentials: LoginCredentials) => void;
  onAlternativeLogin?: (provider: AlternativeLoginProvider) => void;
  className?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const linkClasses =
  "text-primary underline underline-offset-2 transition-colors hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none";

const alternativeButtonClasses =
  "flex h-12 w-full items-center justify-between border border-light bg-transparent px-4 text-sm text-light transition-colors hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none";

function DefaultIllustration() {
  return (
    <div aria-hidden="true" className="relative h-full w-full overflow-hidden">
      <span className="absolute top-[18%] left-[12%] h-40 w-40 rotate-45 border border-border" />
      <span className="absolute top-[55%] left-[30%] h-24 w-24 rotate-45 border border-border" />
      <span className="absolute top-[30%] right-[18%] h-32 w-32 rotate-45 border border-border" />
      <span className="absolute bottom-[12%] right-[8%] h-28 w-28 rotate-45 border border-border" />
    </div>
  );
}

export function LoginPage({
  productName = "UI/UX Component Manager",
  forgotPasswordHref = "#",
  createAccountHref = "#",
  helpDeskHref = "#",
  illustration,
  onSubmit,
  onAlternativeLogin,
  className = "",
}: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: { email?: string; password?: string } = {};
    if (!EMAIL_PATTERN.test(email.trim())) nextErrors.email = "Enter a valid email address.";
    if (!password) nextErrors.password = "Enter your password.";
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;
    onSubmit?.({ email: email.trim(), password, rememberMe });
  };

  return (
    <div className={`flex min-h-screen flex-col bg-bg text-light ${className}`}>
      <header className="flex h-12 shrink-0 items-center gap-4 border-b border-border px-4">
        <button
          type="button"
          aria-label="Open menu"
          className="grid h-8 w-8 place-items-center text-light transition-colors hover:bg-surface-hover focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <MenuIcon className="h-4 w-4" />
        </button>
        <p className="text-sm">{productName}</p>
      </header>

      <div className="flex min-h-0 flex-1">
        <section className="flex w-full shrink-0 flex-col px-8 pt-16 pb-12 lg:w-[28rem] lg:px-12">
          <h1 className="text-3xl font-light">Log in</h1>
          <p className="mt-2 text-sm">
            Don't have an account?{" "}
            <a href={createAccountHref} className={linkClasses}>
              Create an account
            </a>
          </p>

          <hr className="mt-8 mb-8 border-border" />

          <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <label htmlFor="login-email" className="text-xs text-subtle">
                  Continue with email
                </label>
              </div>
              <Input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="username@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                invalid={Boolean(errors.email)}
                invalidText={errors.email}
              />
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <label htmlFor="login-password" className="text-xs text-subtle">
                  Password
                </label>
                <a href={forgotPasswordHref} className={`text-xs ${linkClasses}`}>
                  Forgot password?
                </a>
              </div>
              <Input
                id="login-password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                invalid={Boolean(errors.password)}
                invalidText={errors.password}
              />
            </div>

            <Button type="submit" kind="primary" className="w-full" icon={<ArrowRightIcon className="h-4 w-4" />}>
              <span className="flex-1 text-left">Continue</span>
            </Button>

            <Checkbox label="Remember me" checked={rememberMe} onChange={setRememberMe} />
          </form>

          <hr className="mt-8 mb-8 border-border" />

          <div className="flex flex-col gap-3">
            <p className="text-xs text-subtle">Alternative logins</p>
            <button
              type="button"
              onClick={() => onAlternativeLogin?.("azure")}
              className={alternativeButtonClasses}
            >
              <span>Log in with Azure</span>
              <AzureIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onAlternativeLogin?.("github")}
              className={alternativeButtonClasses}
            >
              <span>Log in with Github</span>
              <GithubIcon className="h-4 w-4" />
            </button>
          </div>

          <hr className="mt-8 mb-6 border-border" />

          <p className="text-sm">
            Need help?{" "}
            <a href={helpDeskHref} className={linkClasses}>
              Contact the help desk
            </a>
          </p>
        </section>

        <section className="hidden flex-1 lg:block">
          {illustration ?? <DefaultIllustration />}
        </section>
      </div>
    </div>
  );
}
