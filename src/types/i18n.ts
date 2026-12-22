import type { Messages, NamespaceKeys, NestedKeyOf, useTranslations } from "next-intl";

type Namespace = NamespaceKeys<Messages, NestedKeyOf<Messages>>;

/** Klucze tłumaczeń dostępne w danej przestrzeni nazw, np. MessageKey<"sections.projects"> */
export type MessageKey<N extends Namespace> = Parameters<
  ReturnType<typeof useTranslations<N>>
>[0];
