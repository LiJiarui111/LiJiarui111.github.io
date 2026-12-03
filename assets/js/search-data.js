// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "Courses I have taught and the materials I prepared as a teaching assistant.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
      
        title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
      section: "Posts",
      handler: () => {
        
          window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
        
      },
    },{id: "post-displaying-external-posts-on-your-al-folio-blog",
      
        title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
      
      description: "",
      section: "Posts",
      handler: () => {
        
          window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
        
      },
    },{id: "news-one-paper-l-f-touch-a-wireless-gelsight-with-decoupled-tactile-and-three-axis-force-sensing-accepted-to-ieee-robotics-and-automation-letters-ra-l",
          title: 'One paper L³F-TOUCH: A Wireless GelSight with Decoupled Tactile and Three-axis Force Sensing...',
          description: "",
          section: "News",},{id: "news-two-papers-sequential-manipulation-planning-for-over-actuated-unmanned-aerial-manipulators-and-aggregating-single-wheeled-mobile-robots-for-omnidirectional-movements-accepted-to-2023-ieee-rsj-international-conference-on-intelligent-robots-and-systems-iros-2023",
          title: 'Two papers Sequential Manipulation Planning for Over-actuated Unmanned Aerial Manipulators and Aggregating Single-wheeled...',
          description: "",
          section: "News",},{id: "news-hello-boston-grateful-to-be-advised-by-professor-heng-yang-to-start-working-as-a-visiting-undergraduate-researcher-at-the-computational-robotics-research-group-at-the-seas-harvard-university",
          title: 'Hello Boston! Grateful to be advised by Professor Heng Yang to start working...',
          description: "",
          section: "News",},{id: "news-happy-to-announce-that-i-have-received-the-chinese-national-scholarship-top-0-2-among-all-the-chinese-undergrads-for-2023",
          title: 'Happy to announce that I have received the Chinese National Scholarship (top 0.2%...',
          description: "",
          section: "News",},{id: "news-thrilled-to-announce-that-the-paper-sequential-manipulation-planning-for-over-actuated-unmanned-aerial-manipulators-on-aerial-manipulation-at-iros-2023-won-the-best-paper-finalist-award-on-mobile-manipulation-looking-forward-to-presenting-it-at-iros",
          title: 'Thrilled to announce that the paper Sequential Manipulation Planning for Over-actuated Unmanned Aerial...',
          description: "",
          section: "News",},{id: "news-honored-to-share-that-i-received-the-schoettler-fellowship-from-mit-cee",
          title: 'Honored to share that I received the Schoettler Fellowship from MIT CEE.',
          description: "",
          section: "News",},{id: "news-happy-to-share-that-i-received-the-nae-grand-challenges-scholar-award-and-the-honor-graduates-award-bachelor-s-from-peking-university",
          title: 'Happy to share that I received the (NAE) Grand Challenges Scholar Award and...',
          description: "",
          section: "News",},{id: "news-i-m-joining-the-laboratory-for-information-and-decision-systems-lids-and-the-department-of-civil-and-environmental-engineering-at-massachusetts-institute-of-technology-mit-as-a-grad-student-looking-forward-to-future-endeavors",
          title: 'I’m joining the Laboratory for Information and Decision Systems (LIDS) and the Department...',
          description: "",
          section: "News",},{id: "news-one-paper-multi-agent-path-finding-via-finite-horizon-hierarchical-factorization-accepted-to-rss-2025-workshop-on-fast-motion-planning-and-control-in-the-era-of-parallelism-and-workshop-on-scalable-and-resilient-multi-robot-systems-decision-making-coordination-and-learning-looking-forward-to-presenting-the-work-in-la",
          title: 'One paper Multi-Agent Path Finding via Finite-Horizon Hierarchical Factorization accepted to RSS 2025...',
          description: "",
          section: "News",},{id: "news-happy-to-announce-that-i-passed-the-phd-qualification-exam-i-am-now-officially-a-phd-candidate-at-mit",
          title: 'Happy to announce that I passed the PhD qualification exam, I am now...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A%69%61%72%75%69%30%31@%6D%69%74.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/LiJiarui111# your GitHub user name", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/jiarui-li-me", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=ddq45VQAAAAJ", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/Jiarui_Li_", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
