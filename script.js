const toolsData = [
  {
    category: "Username Search",
    tools: [
      {
        name: "Namechk",
        url: "https://namechk.com",
        tags: ["username", "social"],
        description:
          "Check username availability across domains and social networks."
      },
      {
        name: "WhatsMyName",
        url: "https://whatsmyname.app/",
        tags: ["username"],
        description: "Find usernames across hundreds of platforms."
      },
      {
        name: "Sherlock",
        url: "https://github.com/sherlock-project/sherlock",
        tags: ["cli", "github"],
        description: "Popular CLI tool to hunt down usernames on many sites."
      },
      {
        name: "Namecheckr",
        url: "https://www.namecheckr.com/",
        tags: ["availability"],
        description: "Instantly check domain and social username availability."
      }
    ]
  },
  {
    category: "Email OSINT",
    tools: [
      {
        name: "Have I Been Pwned",
        url: "https://haveibeenpwned.com/",
        tags: ["breach"],
        description: "Check if an email address was exposed in known breaches."
      },
      {
        name: "EmailRep",
        url: "https://emailrep.io/",
        tags: ["reputation", "api"],
        description: "Email reputation service with API support."
      },
      {
        name: "Holehe",
        url: "https://github.com/megadose/holehe",
        tags: ["cli"],
        description:
          "CLI tool to check if emails are registered on popular sites."
      }
    ]
  },
  {
    category: "Phone / People",
    tools: [
      {
        name: "Truecaller (Web)",
        url: "https://www.truecaller.com/",
        tags: ["phone"],
        description: "Identify unknown callers and search phone numbers."
      },
      {
        name: "Whitepages",
        url: "https://www.whitepages.com/",
        tags: ["people"],
        description: "Find people, phone numbers, and addresses in the US."
      }
    ]
  },
  {
    category: "Domains / DNS",
    tools: [
      {
        name: "DNSDumpster",
        url: "https://dnsdumpster.com/",
        tags: ["dns", "subdomains"],
        description: "Free DNS research and subdomain discovery tool."
      },
      {
        name: "crt.sh",
        url: "https://crt.sh/",
        tags: ["certificates"],
        description: "Search SSL/TLS certificates to discover domains."
      },
      {
        name: "DomainTools Whois",
        url: "https://whois.domaintools.com/",
        tags: ["whois"],
        description: "WHOIS lookup service with domain history data."
      },
      {
        name: "SecurityTrails",
        url: "https://securitytrails.com/",
        tags: ["dns", "history"],
        description: "Domain, DNS, and historical records lookup."
      }
    ]
  },
  {
    category: "IP / Network",
    tools: [
      {
        name: "Shodan",
        url: "https://www.shodan.io/",
        tags: ["devices", "search"],
        description: "Search engine for internet-connected devices."
      },
      {
        name: "Censys",
        url: "https://search.censys.io/",
        tags: ["certs", "hosts"],
        description: "Discover devices and certificates across the internet."
      },
      {
        name: "ipinfo",
        url: "https://ipinfo.io/",
        tags: ["ip", "geo"],
        description: "IP geolocation and network data API."
      }
    ]
  },
  {
    category: "Leaks / Pastes",
    tools: [
      {
        name: "DeHashed",
        url: "https://www.dehashed.com/",
        tags: ["breach"],
        description:
          "Search breached databases for emails, usernames, and more."
      },
      {
        name: "Intelligence X",
        url: "https://intelx.io/",
        tags: ["search"],
        description: "Search engine for leaks, darknet, and public data."
      },
      {
        name: "Pastebin",
        url: "https://pastebin.com/",
        tags: ["pastes"],
        description: "Online service for sharing text and code pastes."
      }
    ]
  },
  {
    category: "Images / Reverse",
    tools: [
      {
        name: "Google Images",
        url: "https://images.google.com/",
        tags: ["reverse"],
        description: "Reverse image search using Google’s database."
      },
      {
        name: "Yandex Images",
        url: "https://yandex.com/images/",
        tags: ["reverse"],
        description: "Reverse image search with strong face-matching."
      },
      {
        name: "TinEye",
        url: "https://tineye.com/",
        tags: ["reverse"],
        description: "Reverse image search engine with match history."
      },
      {
        name: "Exif.tools",
        url: "https://exif.tools/",
        tags: ["metadata"],
        description: "View metadata (EXIF) embedded in image files."
      }
    ]
  },
  {
    category: "Maps / Geoint",
    tools: [
      {
        name: "Google Earth Web",
        url: "https://earth.google.com/web/",
        tags: ["satellite"],
        description: "3D satellite imagery and mapping from Google Earth."
      },
      {
        name: "OpenStreetMap",
        url: "https://www.openstreetmap.org/",
        tags: ["map"],
        description: "Community-driven open-source world map."
      },
      {
        name: "Mapillary",
        url: "https://www.mapillary.com/",
        tags: ["street"],
        description: "Crowdsourced street-level imagery for maps."
      }
    ]
  },
  {
    category: "Social Platforms",
    tools: [
      {
        name: "Twitter Advanced Search",
        url: "https://twitter.com/search-advanced",
        tags: ["twitter"],
        description: "Advanced filtering for Twitter searches."
      },
      {
        name: "Reddit Search",
        url: "https://redditsearch.io/",
        tags: ["reddit"],
        description: "Search Reddit posts and comments with filters."
      },
      {
        name: "Facebook Search",
        url: "https://www.facebook.com/search/",
        tags: ["facebook"],
        description: "Find posts, people, and groups on Facebook."
      },
      {
        name: "TikTok Web",
        url: "https://www.tiktok.com/",
        tags: ["tiktok"],
        description: "Browse TikTok profiles and content without the app."
      }
    ]
  },
  {
    category: "File / Malware",
    tools: [
      {
        name: "VirusTotal",
        url: "https://www.virustotal.com/",
        tags: ["files"],
        description: "Scan files, URLs, and domains for malware."
      },
      {
        name: "Hybrid Analysis",
        url: "https://www.hybrid-analysis.com/",
        tags: ["sandbox"],
        description: "Free malware analysis sandbox with detailed reports."
      },
      {
        name: "Any.Run",
        url: "https://any.run/",
        tags: ["sandbox"],
        description: "Interactive sandbox for analyzing malware behavior."
      }
    ]
  }
];

const container = document.getElementById("tools-container");
const searchInput = document.getElementById("search");

function renderTools(query = "") {
  const container = document.getElementById("tools-container");
  container.innerHTML = "";

  // Helper to highlight matches
  function highlight(text) {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, "gi");
    return text.replace(
      regex,
      `<mark class="bg-pink-400 text-white rounded rounded-br-none px-1 rounded-tl-none font-bold">$1</mark>`
    );
  }

  toolsData.forEach(category => {
    const filteredTools = category.tools.filter(
      tool =>
        tool.name.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query) ||
        tool.tags.some(tag => tag.toLowerCase().includes(query))
    );

    if (filteredTools.length > 0) {
      const section = document.createElement("div");
      section.className = "mb-10";

      const title = document.createElement("h2");
      title.className =
        "text-xl font-bold mb-4 border-b border-accent inline-block pb-1";
      title.textContent = category.category;
      section.appendChild(title);

      const grid = document.createElement("div");
      grid.className = "grid md:grid-cols-2 lg:grid-cols-3 gap-4";

      filteredTools.forEach(tool => {
        const card = document.createElement("a");
        card.href = tool.url;
        card.target = "_blank";
        card.className =
          "block p-4 rounded-lg rounded-br-none rounded-tl-none border border-white/10 bg-white/5 hover:border-accent hover:shadow-lg transition";

        // Use highlight() for matches
        card.innerHTML = `
                <h3 class="font-semibold text-lg mb-1">${highlight(
                  tool.name
                )}</h3>
                <p class="text-sm text-gray-400 mb-2">${highlight(
                  tool.description
                )}</p>
                <div class="flex flex-wrap gap-1">
                  ${tool.tags
                    .map(
                      tag =>
                        `<span class="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded">${highlight(
                          tag
                        )}</span>`
                    )
                    .join("")}
                </div>
              `;

        grid.appendChild(card);
      });

      section.appendChild(grid);
      container.appendChild(section);
    }
  });
}

searchInput.addEventListener("input", e =>
  renderTools(e.target.value.toLowerCase())
);

renderTools();

const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");
let particlesArray = [];
let mouse = { x: null, y: null };

window.addEventListener("mousemove", e => {
  mouse.x = e.x;
  mouse.y = e.y;
});
window.addEventListener("resize", resizeCanvas);

class Particle {
  constructor(x, y, directionX, directionY, size, color) {
    this.x = x;
    this.y = y;
    this.directionX = directionX;
    this.directionY = directionY;
    this.size = size;
    this.color = color;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
  update() {
    if (this.x + this.size > canvas.width || this.x - this.size < 0)
      this.directionX = -this.directionX;
    if (this.y + this.size > canvas.height || this.y - this.size < 0)
      this.directionY = -this.directionY;
    this.x += this.directionX;
    this.y += this.directionY;

    if (mouse.x && mouse.y) {
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 100) {
        this.x += dx / distance;
        this.y += dy / distance;
      }
    }
    this.draw();
  }
}

function init() {
  particlesArray = [];
  const numberOfParticles = (canvas.width * canvas.height) / 15000;
  for (let i = 0; i < numberOfParticles; i++) {
    const size = Math.random() * 2 + 1;
    const x = Math.random() * (canvas.width - size * 2);
    const y = Math.random() * (canvas.height - size * 2);
    const directionX = Math.random() * 0.4 - 0.2;
    const directionY = Math.random() * 0.4 - 0.2;
    particlesArray.push(
      new Particle(x, y, directionX, directionY, size, "#38bdf8")
    );
  }
}

function connect() {
  for (let a = 0; a < particlesArray.length; a++) {
    for (let b = a; b < particlesArray.length; b++) {
      const dx = particlesArray[a].x - particlesArray[b].x;
      const dy = particlesArray[a].y - particlesArray[b].y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 120) {
        ctx.strokeStyle = "rgba(56,189,248,0.2)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
        ctx.stroke();
      }
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particlesArray.forEach(p => p.update());
  connect();
  requestAnimationFrame(animate);
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  init();
}

resizeCanvas();
animate();

setTimeout(() => {
  const disclaimer = document.getElementById("disclaimer");
  if (disclaimer) {
    disclaimer.style.opacity = "0"; // fade out
    setTimeout(() => disclaimer.remove(), 700); // remove after transition
  }
}, 2000); // 3 seconds delay
