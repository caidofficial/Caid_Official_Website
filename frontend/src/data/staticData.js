// Static fallback data used when backend APIs are not available (e.g. on Vercel without env keys)
export const company = {
  about: {
    mission: "Building precise detection tools to stop synthetic media abuse.",
    urgency: "The problem is critical. The market is massive. The action is now."
  },
  contact: {
    email: "thecaidofficial@gmail.com"
  }
};

export const roadmap = {
  milestones: [
    {
      id: 1,
      target: "SEP 2025",
      product: "Blockchain-based Browser Plugin (Beta)",
      function: "Enables a community of users to help identify and flag potential AI-generated media, creating a distributed ledger of trust.",
      status: "In Progress"
    },
    {
      id: 2,
      target: "Q1/Q2 2026",
      product: "Automated Detection Engine v1.0",
      function: "An advanced algorithm for automatic synthetic media detection, powered by extensive R&D",
      status: "R&D Phase"
    },
  ]
};

export const team = {
  founders: [
    {
      id: "f1",
      name: "Sriram Saiteja",
      role: "CEO, Founder",
      focus: "Vision, Strategy, Business Development",
      bio: "Seven years of experience in Software Industry.",
      linkedin: "https://www.linkedin.com/in/sriramsaiteja/",
      image: "images/ceo.jpg"
    },
    {
      id: "f2",
      name: "Sunil Kumar Nallani",
      role: "CTO, Co-founder",
      focus: "Technology, R&D, Product Development",
      bio: "Masters Student at University of Gottingen.",
      linkedin: "https://www.linkedin.com/in/nallani-sunil-kumar-67227a243/",
      image: "images/prof photo.jpg"
    }
  ]
};

export default { company, roadmap, team };