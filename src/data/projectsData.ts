export interface Project {
  id: string;
  titleKey: string;
  descriptionKey: string;
  fullDescriptionKey: string;
  image: string;
  images: string[];
  tags: string[];
  github: string;
  demo: string;
  color: string;
  featuresKey: string[];
  techStackKey: string[];
}

export const projects: Project[] = [
  {
    id: "ai-scoliometer-rtg",
    titleKey: "projects.project1.title",
    descriptionKey: "projects.project1.description",
    fullDescriptionKey: "projects.project1.fullDescription",
    image: "/media/projects/ai-scolio/1763288527972.jpg",
    images: [
      "/media/projects/ai-scolio/1763288527972.jpg",
      "/media/projects/ai-scolio/1761682276323.jpg",
    ],
    tags: ["Python", "Tkinter", "AI", "Ultralytics", "OpenCV", "NumPy"],
    github: "https://github.com/Filip0221/scolio-ai",
    demo: "https://youtu.be/raO7IMsMp6w",
    color: "from-purple-500 to-pink-500",
    featuresKey: "projects.project1.features",
    techStackKey: "projects.project1.techStack",
  },
  {
    id: "ios-swift-app",
    titleKey: "projects.project2.title",
    descriptionKey: "projects.project2.description",
    fullDescriptionKey: "projects.project2.fullDescription",
    image: "/media/projects/scoliometer/IMG_0422.PNG",
    images: [
      "/media/projects/scoliometer/IMG_0422.PNG",
      "/media/projects/scoliometer/IMG_0421.PNG",
      "/media/projects/scoliometer/IMG_0423.PNG",
      "/media/projects/scoliometer/IMG_0424.PNG",
      "/media/projects/scoliometer/IMG_0425.PNG",
    ],
    tags: ["Swift", "SwiftUI", "iOS", "CoreMotion", "SwiftData"],
    github: "https://github.com/Filip0221/scoliometer-public",
    demo: "#",
    color: "from-cyan-500 to-blue-500",
    featuresKey: "projects.project2.features",
    techStackKey: "projects.project2.techStack",
  },
  {
    id: "django-shop",
    titleKey: "projects.project3.title",
    descriptionKey: "projects.project3.description",
    fullDescriptionKey: "projects.project3.fullDescription",
    image: "/media/projects/formulas/Zrzut ekranu 2025-12-1 o 19.07.51.png",
    images: [
      "/media/projects/formulas/Zrzut ekranu 2025-12-1 o 19.07.51.png",
      "/media/projects/formulas/Zrzut ekranu 2025-12-1 o 19.07.57.png",
      "/media/projects/formulas/Zrzut ekranu 2025-12-1 o 19.08.12.png",
    ],
    tags: ["Django (Python)", "React", "REST API", "VPS"],
    github: "https://github.com/Filip0221/formulasofmotherearth---public",
    demo: "https://www.formulasofmotherearth.com/",
    color: "from-orange-500 to-red-500",
    featuresKey: "projects.project3.features",
    techStackKey: "projects.project3.techStack",
  },
  {
    id: "iOS-light-controller-app",
    titleKey: "projects.project4.title",
    descriptionKey: "projects.project4.description",
    fullDescriptionKey: "projects.project4.fullDescription",
    image: "/media/projects/lightcontrol/master.png",
    images: [
      "/media/projects/lightcontrol/foto1.png",
      "/media/projects/lightcontrol/IMG_0426.PNG",
      "/media/projects/lightcontrol/IMG_0427.PNG",
      "/media/projects/lightcontrol/incoming-1DE83F68-B9B4-42D3-BD55-76FD381C0AE5.PNG",
    ],
    tags: ["microPython", "Swift", "SwiftUI", "esp23"],
    github: "https://github.com/Filip0221/lightcontrol/tree/main",
    demo: "#",
    color: "from-green-500 to-emerald-500",
    featuresKey: "projects.project4.features",
    techStackKey: "projects.project4.techStack",
  },
];
