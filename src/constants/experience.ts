import type { ByProfile, Job } from "@/types";

export const experienceData: ByProfile<Job> = {
  backend: [
    {
      id: "pmi",
      employerName: "PMI Poland Chapter",
      link: "https://pmi.org.pl/",
      logoLink: "https://w7.pngwing.com/pngs/308/703/png-transparent-pmi-hd-logo.png",
      duties: 2,
      techStack: [
        ["PHP", "Laravel", "PostgreSQL"],
        ["React", "TypeScript"],
        ["Docker", "CI/CD"],
      ],
      from: "2026-06-01",
      to: "Present",
    },
    {
      id: "ideo",
      employerName: "Ideo Software",
      link: "https://www.ideo.pl/",
      logoLink: "https://media.licdn.com/dms/image/v2/D4D0BAQE8NPUqHbC9Sg/company-logo_200_200/B4DZk5EEY8IcAI-/0/1757598992332/ideo_sp_z_o_o__logo?e=1796860800&v=beta&t=kshMyRwKbLQQ8Q4mqESkTGJFN5rIeGYg33xuHPDgUrw",
      duties: 3,
      techStack: [
        ["PHP", "Laravel", "PostgreSQL"],
        ["Vue", "Shopify"],
        ["GraphQL", "SOAP"],
      ],
      from: "2026-03-01",
      to: "2026-07-30",
    },
    {
      id: "x-one",
      employerName: "X-one",
      link: "https://x-one.pl/",
      logoLink: "https://media.licdn.com/dms/image/v2/D4D0BAQEUO6UOvWI67w/company-logo_200_200/company-logo_200_200/0/1705392344430/x_one_sp_z_o_o_logo?e=1796860800&v=beta&t=aaXJAGh50TmMu756m2_Rvmgtips7up3tP0u-sr5IJg0",
      duties: 5,
      techStack: [
        ["PHP", "Symfony 6", "PostgreSQL", "PHPUnit"],
        ["Stimulus", "Turbo", "Node.js", "Express"],
        ["Docker", "Redis"],
        // Projekt i implementacja modułu reguł promocyjnych umożliwiającego definiowanie złożonych warunków promowania
        // Proces synchronizacji ofert produktów z serwisów zewnętrznych
        // Moduł uprawnień użytkowników
      ],
      from: "2025-06-01",
      to: "2026-01-31",
    },
    {
      id: "contelizer",
      employerName: "Contelizer",
      link: "https://contelizer.pl",
      logoLink: "https://contelizer.pl/wp-content/uploads/2026/10/contelizer_logo_dane_strukturalne_512.png",
      duties: 6,
      techStack: [
        ["PHP", "Symfony", "API Platform", "PHPUnit"],
        ["SQL", "JavaScript", "GitLab"],
        ["Docker", "Redis", "CI/CD", "Bash"],
      ],
      from: "2023-09-01",
      to: "2025-04-30",
    },
    {
      id: "cogitech",
      employerName: "Cogitech",
      link: "https://cogitech.pl",
      logoLink: "https://media.licdn.com/dms/image/v2/C560BAQGQhEeYEjXfvw/company-logo_200_200/company-logo_200_200/0/1630581273312/cogitech_group_logo?e=1796860800&v=beta&t=GCrsmwZ5zLxnmScxqVgA08SimgFGhLuR3hYmDU1-_LQ",
      duties: 4,
      techStack: [
        ["PHP", "Symfony", "Twig"],
        ["JavaScript", "Vue (TypeScript)"],
        ["Docker", "GitHub", "MySQL"],
      ],
      from: "2022-05-01",
      to: "2023-02-28",
    },
  ],
  data_engineer: [
    {
      id: "erste-mid",
      employerName: "Erste Bank Polska",
      link: "https://www.erste.pl/kariera",
      logoLink: "https://yt3.googleusercontent.com/ORhdff4QPrY5Kj8lgOFcnrLMKoJDHOs-xRXN8Khdqv229zuPazh0c19fQ2wwR4gl_MzOwCA6jTc=s900-c-k-c0x00ffffff-no-rj",
      duties: 1,
      from: "2027-01-01",
      to: "Present",
    },
    {
      id: "erste-internship",
      employerName: "Erste Bank Polska",
      link: "https://www.erste.pl/kariera",
      logoLink: "https://yt3.googleusercontent.com/ORhdff4QPrY5Kj8lgOFcnrLMKoJDHOs-xRXN8Khdqv229zuPazh0c19fQ2wwR4gl_MzOwCA6jTc=s900-c-k-c0x00ffffff-no-rj",
      duties: 1,
      techStack: [
        ["Python", "Power BI", "ETL"],
        ["PostgreSQL", "Airflow"],
        [],
      ],
      from: "2026-07-01",
      to: "2026-12-31",
    },
    {
      id: "europegaz",
      employerName: "Europegaz",
      link: "https://github.com/kabix09",
      duties: 4,
      techStack: [
        ["Python", "Linear Programming", "Pandas"],
        ["NumPy", "External API", "ETL"],
        [],
      ],
      from: "2025-09-01",
      to: "2025-12-31",
    }
  ],
};
