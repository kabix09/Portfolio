export type Profile = "backend" | "data_engineer";

/** Lista elementów zdefiniowana osobno dla każdego profilu */
export type ByProfile<T> = Readonly<Record<Profile, readonly T[]>>;

export interface ProfileTab {
  id: Profile;
  label: string;
}
