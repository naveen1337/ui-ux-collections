import type { ComponentProps } from "react";
import { LoginPage as CollectionLoginPage } from "../../../components/pre-made-pages/react/login-page";

export type AppLoginPageProps = ComponentProps<typeof CollectionLoginPage>;

export function AppLoginPage(props: AppLoginPageProps) {
  return <CollectionLoginPage {...props} />;
}
