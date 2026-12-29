/* EDIT THIS FILE to change the site.
   New project: copy a block in "projects", give it a new id,
   then add that id to pages.home.projects and/or pages.games.projects.
   Optional fields: image:"images/x.png", video:"https://www.youtube.com/embed/ID",
   links:[["Label","url"]], details:[{heading, text, points:[], code}]            */
const SITE = {
  name: "Michael Baxendale",
  email: "michael.adam.baxendale@gmail.com",
  linkedin: "https://www.linkedin.com/in/michael-a-baxendale",
  github: "https://github.com/MBax04",
  cv: "Michael_Baxendale_CV.pdf", // set to "cv.pdf" after uploading a copy without your phone number or postcode

  pages: {
    home: {
      headline: "I build software that works in the real world.",
      intro: "Final-year MSci Computing Science student at the University of Glasgow, specialising in data science. I work on computer vision, robotics and back-end systems.",
      projects: ["arm", "driverless", "sudoku", "lisu"],
      sections: [
        ["Education", ["MSci Computing Science with Specialism in Data Science, University of Glasgow, 2022 – 2027. Predicted First Class."]],
        ["Publication", ["Co-authored “UNet-Based Keypoint Regression for 3D Cone Localization in Autonomous Racing”, accepted to the ICCV End-to-End 3D Learning Workshop 2025. https://arxiv.org/abs/2602.21904"]],
        ["Skills", ["Languages: Python, C#, Java, Bash, HTML", "ML and vision: PyTorch, YOLO, OpenCV, MediaPipe, scikit-learn, NumPy, Pandas", "Robotics: ROS2, Gazebo, CARLA, CarMaker, AVxcelerate, RViz", "Web and tools: ASP.NET Core, Django, REST APIs, Azure, Docker, Git, GitLab CI/CD, Linux"]],
        ["Awards and hackathons", ["University of Glasgow Racing Society Autonomous Innovation Award, 2025", "2nd place, Code Olympics 2025", "2nd place, Do You Have the Guts 2024", "Competed in JPMorgan Chase Code for Good 2024"]]
      ]
    },
    games: {
      headline: "I make games, from first prototype to app store.",
      intro: "I started building Unity games in 2019 to find out how they work. Since then I have made 6 games, alone, in a pair and in small teams.",
      projects: ["sudoku", "horror", "mystery", "game5", "game6"],
      sections: [
        ["In numbers", ["6 Unity games", "Over 10,000 views on games published online", "Hundreds of downloads for Sudoku Evolutions"]],
        ["Game development skills", ["C#, Unity, Git", "Android and iOS releases", "Lorem ipsum: gameplay systems, AI, UI, tools"]],
        ["What I enjoy building", ["Lorem ipsum dolor sit amet."]]
      ],
      code: { // a worked example of one system you designed
        title: "System spotlight: lorem ipsum",
        text: "Lorem ipsum: the problem this system solves and how its parts fit together.",
        points: ["Architecture: lorem ipsum", "A design decision and its trade-off: lorem ipsum", "What I would change: lorem ipsum"],
        code: "// Paste a short, representative C# excerpt here\npublic interface IExample\n{\n    void Run();\n}",
        link: "https://github.com/MBax04"
      }
    }
  },

  projects: {
    arm: {
      title: "Gesture control for a robot arm", date: "2025 – present", tags: "MediaPipe, ROS2, Python",
      summary: "Controlling a robot arm by hand using a standard webcam instead of a stereo camera.",
      points: ["Comparable to a stereo camera under normal hand use, at over 90% lower hardware cost", "Less robust to extreme hand poses", "Honours dissertation completed 2026; my MSci project, in progress, extends it with a 3D hand model"],
      details: [{ heading: "How it works", text: "Robot control needs relative depth, not absolute depth, so the apparent size of the hand stands in for distance." }]
    },
    driverless: {
      title: "Formula Student driverless car", date: "2023 – present", tags: "YOLO, PyTorch, ROS2, CARLA",
      summary: "Computer vision and simulation for the University of Glasgow’s autonomous race car.",
      points: ["2nd of 27 teams at Formula Student AI UK in 2026, 3rd in 2024 and 2025", "Retrained cone detection, improving recall by 21% (0.705 to 0.852 on a validation split)", "Team lead on our trial of Ansys AVxcelerate sensor simulation", "Built camera and depth sensor models in CARLA and connected them to ROS2"]
    },
    lisu: {
      title: "Course creation web app", date: "2024 – 2025", tags: "ASP.NET, C#, Azure, GitLab CI",
      summary: "A university client project, part of my degree, for the Learning Innovation Support Unit.",
      points: ["Database design, authentication and single sign-on with Microsoft Entra ID", "Deployed on Azure App Service with Azure SQL Database", "CI/CD pipeline that builds, lints and tests every merge request"]
    },
    sudoku: {
      title: "Sudoku Evolutions", date: "2025 – present", tags: "Unity, C#, Android, iOS",
      summary: "A Sudoku-inspired mobile puzzle game from Trinity Puzzles Ltd, a company I co-founded.",
      points: ["Led development and published on both app stores", "Hundreds of downloads"],
      links: [["Google Play", "https://play.google.com/store/apps/details?id=com.TrinityPuzzlesLtd.SudokuEvolutions"], ["App Store", "https://apps.apple.com/us/app/sudoku-evolutions/id6754468775"], ["Company site", "https://www.trinity-puzzles.com/index.html"]],
      details: [{ heading: "Design and development", text: "Lorem ipsum: mechanics, architecture and what I learned." }]
    },
    horror: { title: "2D horror game", date: "2024", tags: "Unity, C#", summary: "A horror game with dynamic lighting. 2nd place, Do You Have the Guts 2024.", points: ["Lorem ipsum: my part in it"] },
    mystery: { title: "Murder mystery game", date: "2023", tags: "Unity, C#, OpenAI API", summary: "A murder mystery with AI-generated dialogue, made for Do You Have the Guts 2023.", points: ["Lorem ipsum: my part in it"] },
    game5: { title: "Lorem ipsum game", date: "Year", tags: "Unity, C#", summary: "Lorem ipsum dolor sit amet.", points: ["Lorem ipsum"] },
    game6: { title: "Lorem ipsum game", date: "Year", tags: "Unity, C#", summary: "Lorem ipsum dolor sit amet.", points: ["Lorem ipsum"] }
  }
};