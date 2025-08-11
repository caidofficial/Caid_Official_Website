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
      product: "Automated Image Detection System v1.0",
      function: "An advanced algorithm for automatic synthetic image detection, powered by extensive R&D. Research and implementation will commence once adequate funding is secured.",
      status: "R&D Phase"
    },
     {
      id: 3,
      target: "",
      product: "Automated Audio Detection System v2.0",
      function: "Enhanced detection capabilities focusing on advanced audio analysis to identify synthetic or manipulated sound content with high precision. Development will begin after funding is secured and R&D is completed.",
      status: "R&D Phase"
    },
     {
      id: 4,
      target: "",
      product: "Automated Video Detection System v3.0",
      function: "Comprehensive detection upgrade incorporating robust video analysis to identify deepfakes and other synthetic visual manipulations. Work will proceed once funding is obtained and R&D milestones are achieved.",
      status: "R&D Phase"
    },
  ]
};


export const solutions = {
  tailoredFor: [
    {
      id: 1,
      title: "Government Agencies",
      description: "Specialized plugins and dedicated cloud servers with application instances for government agencies for increased privacy and security in detecting synthetic media in government applications, EHR, processes, law enforcement offices etc."
    },
    {
      id: 2,
      title: "Immigration Authorities",
      description: "Dedicated and specially fine-tuned algorithmic implementations for detecting immigration fraud in terms of deepfake identities, digital signatures and other synthetic media."
    },
    {
      id: 3,
      title: "Corporate Offices",
      description: "Fast and efficient implementations for corporate offices to rapidly detect any biometric fraud using deepfake image identities, voice and video authentication systems suited for various scenarios like, important meetings, presentations, interviews, any kind of proposals, etc."
    },
    {
      id: 4,
      title: "Individual Use",
      description: "Any individuals who care – actually must, in a rapidly evolving AI era, can have a pocket friendly mobile app, a browser plugin or for that matter, just a little app on your laptop/desktop."
    },
    {
      id: 5,
      title: "Enterprise Solutions",
      description: "Any enterprise that likes a custom setup can opt/request for a specialized implementation."
    },
    {
      id: 6,
      title: "Completely Custom",
      description: "We will also undertake any completely custom implementations that you might require in combating the problem of Synthetic Media abuse."
    }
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
      linkedin: "",
      image: ""
    },
    {
      id: "f2",
      name: "Sunil Kumar Nallani",
      role: "CTO, Co-founder",
      focus: "Technology, R&D, Product Development",
      bio: "Masters Student at University of Gottingen.",
      linkedin: "",
      image: ""
    }
  ]
};

export default { company, roadmap, solutions, team };