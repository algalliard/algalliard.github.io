// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publicaciones",
          title: "publicaciones",
          description: "Publicaciones científicas por catogorías organizadas por fecha de publicación.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-proyectos",
          title: "proyectos",
          description: "Lista de proyectos científicos liderados y en los que he participado.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-docencia-y-divulgación",
          title: "docencia y divulgación",
          description: "Docencia y eventos de divulgación impartidos en universidades y organizaciones públicas.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "post-retreat-cabimer-2026",
        
          title: "Retreat CABIMER 2026",
        
        description: "Post sobre el Retreat de CABIMER 2026",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/RetiroCabimer26/";
          
        },
      },{id: "post-3º-asamblea-conexión-bcb-2026",
        
          title: "3º Asamblea Conexión BCB 2026",
        
        description: "Post sobre el meeting y workshop de la Conexión BCB en Madrid",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/ConexionBCB26/";
          
        },
      },{id: "post-cabimer-annual-meeting-and-workshop",
        
          title: "CABIMER Annual Meeting and Workshop",
        
        description: "Post sobre el meeting y workshop anual de CABIMER",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/CabimerAnnualMeeting/";
          
        },
      },{id: "post-r2g2-meeting",
        
          title: "R2G2 Meeting",
        
        description: "Post sobre la reunión del consorcio R2G2",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/R2G2_meeting/";
          
        },
      },{id: "post-retreat-cabimer-2025",
        
          title: "Retreat CABIMER 2025",
        
        description: "Post sobre el Retreat de CABIMER 2025",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/RetreatCABIMER/";
          
        },
      },{id: "post-gala-momentum-octubre-2025",
        
          title: "Gala Momentum Octubre 2025",
        
        description: "Post sobre la Gala Momentum en Madrid 2025",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/GalaMomentum/";
          
        },
      },{id: "post-workshop-conexión-genoma-en-cabimer-2025",
        
          title: "Workshop Conexión Genoma en CABIMER 2025",
        
        description: "Post sobre el workshop de Conexión Genoma en CABIMER. Octubre de 2025.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/WorkshopCGenoma/";
          
        },
      },{id: "post-evento-oficial-de-generación-d-en-madrid-2025",
        
          title: "Evento oficial de Generación D en Madrid 2025",
        
        description: "Post sobre el evento oficial de Generación D en Madrid",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/GeneracionD/";
          
        },
      },{id: "post-2º-asamblea-conexión-bcb-2025",
        
          title: "2º Asamblea Conexión BCB 2025",
        
        description: "Post sobre el meeting y workshop de la Conexión BCB en Madrid",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/ConexionBCB/";
          
        },
      },{id: "post-reunión-programa-momentum-26-de-febrero-de-2025",
        
          title: "Reunión Programa Momentum 26 de Febrero de 2025",
        
        description: "Post sobre la reunión del 26 de Febrero en Madrid sobre el programa Momentum del CSIC",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/Meeting26F/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "projects-programa-momentum-csic",
          title: 'Programa MOMENTUM - CSIC',
          description: "Proyecto Momentum - Identificación de determinantes genéticos y epigenéticos en la resistencia al estrés epigenético en cáncer.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-uniti-unification-of-treatments-and-interventions-for-tinnitus-patients",
          title: 'UNITI Unification of treatments and Interventions for Tinnitus patients',
          description: "Participación en el Proyecto Europeo UNITI.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-trasfondo-genético-de-la-enfermedad-de-ménière",
          title: 'Trasfondo genético de la enfermedad de Ménière',
          description: "Participación en proyectos de investigación para la búsqueda de marcadores genéticos relacionados con la aparición y evolución de la enfermedad de Ménière.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%6C%76%61%72%6F.%67%61%6C%6C%65%67%6F@%63%61%62%69%6D%65%72.%65%73", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/algalliard", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-6068-8965", "_blank");
        },
      },{
        id: 'social-publons',
        title: 'Publons',
        section: 'Socials',
        handler: () => {
          window.open("https://publons.com/a/NnBP1C0AAAAJ/", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile//", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=NnBP1C0AAAAJ", "_blank");
        },
      },{
        id: 'social-scopus',
        title: 'Scopus',
        section: 'Socials',
        handler: () => {
          window.open("https://www.scopus.com/authid/detail.uri?authorId=5719208312", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/gallegomics", "_blank");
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
