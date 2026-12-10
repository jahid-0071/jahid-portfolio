import type { AchievementItem } from "@/types/portfolio";

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "award-swe-indoor-games-2026-chess",
    title: "Runner Up — Chess",
    category: "awards",
    event: "SWE Indoor Games 2026",
    organization: "DIU Software Engineering Club",
    date: "2026",
    caption:
      "Runner Up trophy in Chess at SWE Indoor Games 2026, organised by the DIU Software Engineering Club at Daffodil International University.",
    imageUrl:
      "/assets/achievements/award-swe-indoor-games-2026-chess-runner-up.jpeg",
    imageAlt:
      "Trophy engraved SWE Indoor Games 2026 Runner Up Chess organised by DIU Software Engineering Club",
  },
  {
    id: "award-orientation-summer-2025-chess",
    title: "1st Place — Chess Competition",
    category: "awards",
    event: "Orientation Program Summer 2025",
    organization: "Daffodil International University",
    date: "Summer 2025",
    caption:
      "First-place crest from the Chess Competition held during the Orientation Program Summer 2025 at Daffodil International University.",
    imageUrl:
      "/assets/achievements/award-orientation-summer-2025-chess-1st.jpeg",
    imageAlt:
      "Crest engraved Daffodil International University Orientation Program Summer 2025 1st Chess Competition",
  },
  {
    id: "award-daulatpur-science-fair-2019",
    title: "2nd Place — Daulatpur Upazila Science Fair & Project Show",
    category: "awards",
    event: "School-level Science Fair and Project Show",
    organization: "Daulatpur Upazila",
    date: "November 2019",
    caption:
      "2nd Place award at the school-level Daulatpur Upazila Science Fair & Project Show for presenting Renewable Energy and Oil-to-Gas projects.",
    imageUrl: "/assets/achievements/science-fair-2019-award.jpeg",
    imageAlt:
      "Md. Jahid Hasan and team holding the 2nd Place award crest at Daulatpur Upazila Science Fair and Project Show in November 2019",
    tags: ["Renewable Energy", "Oil-to-Gas Project"],
    supportingPhotos: [
      {
        imageUrl: "/assets/achievements/science-fair-2019-project.jpeg",
        imageAlt:
          "Science fair showcase table displaying the Renewable Energy and Oil-to-Gas projects at Daulatpur Upazila Science Fair",
        caption:
          "Science fair project booth featuring the Renewable Energy and Oil-to-Gas models.",
      },
    ],
  },
  {
    id: "moment-swe-department-presentation",
    title: "Department of Software Engineering Award Presentation",
    category: "moments",
    event: "Department Award Presentation",
    organization: "Department of Software Engineering, DIU",
    date: null,
    caption:
      "Receiving the chess award alongside faculty members in front of the Department of Software Engineering wall at Daffodil International University.",
    imageUrl:
      "/assets/achievements/moment-swe-department-award-presentation.jpeg",
    imageAlt:
      "Md. Jahid Hasan receiving a chess award with faculty members at the Department of Software Engineering, DIU",
  },
  {
    id: "moment-orientation-summer-2025-stage",
    title: "Orientation Program Summer 2025 — Award Giving Ceremony",
    category: "moments",
    event: "Sports Event Award Giving Ceremony",
    organization: "Daffodil International University",
    date: "Summer 2025",
    caption:
      "On-stage group moment with faculty members and fellow awardees during the Orientation Program Summer 2025 Sports Event Award Giving Ceremony at DIU.",
    imageUrl:
      "/assets/achievements/moment-orientation-summer-2025-ceremony.jpeg",
    imageAlt:
      "Award Giving Ceremony group photograph on stage during Orientation Program Summer 2025 at Daffodil International University",
  },
];
