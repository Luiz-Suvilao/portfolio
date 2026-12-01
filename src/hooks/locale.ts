import { useRouter } from "next/router";
import { useTranslations } from "next-intl";
import keys from "../messages/keys.json";

export function useLocaleText() {
  const { locale = "pt-BR", asPath, push } = useRouter();
  const translate = useTranslations("legacy");
  return {
    t: (text: string) => {
      const key = (keys as Record<string, string>)[text];
      return key ? translate(key) : text;
    },
    locale,
    switchLocale: () => push(asPath, asPath, { locale: locale === "en" ? "pt-BR" : "en" }),
  };
}
