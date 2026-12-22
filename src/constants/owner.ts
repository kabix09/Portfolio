// Next.js podstawia NEXT_PUBLIC_* tylko przy bezpośrednim odwołaniu do process.env.NAZWA
export const owner = {
  firstName: process.env.NEXT_PUBLIC_FIRSTNAME,
  surName: process.env.NEXT_PUBLIC_SURNAME,
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL,
  githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL,
} as const;
