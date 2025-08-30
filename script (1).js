// Create main container
const app = document.createElement("div");
app.style.fontFamily = "Arial, sans-serif";
app.style.padding = "20px";
app.style.background = "#f9f9f9";
app.style.minHeight = "100vh";
app.style.color = "#333";

// Header
const header = document.createElement("header");
header.innerHTML = `
  <h1 style="color:#2c3e50;">Hi, I'm Asma 🌙</h1>
  <p style="font-size:18px; color:#555;">A Computer Science Student | Future Innovator 🚀</p>
`;
app.appendChild(header);

// About Section
const about = document.createElement("section");
about.innerHTML = `
  <h2 style="color:#27ae60;">About Me</h2>
  <p>
    I'm a Computer Science undergraduate passionate about technology, innovation, 
    and creating solutions that can change lives. I love exploring AI, coding, 
    and building projects that help society 🌍.
  </p>
`;
app.appendChild(about);

// Skills Section
const skills = document.createElement("section");
skills.innerHTML = `
  <h2 style="color:#2980b9;">Skills</h2>
  <ul style="list-style: none; padding:0;">
    <li>💻 Programming: C, Python, JavaScript</li>
    <li>🎨 Web Development: HTML, CSS, JS</li>
    <li>🤖 AI & Machine Learning: Beginner</li>
    <li>🌍 Languages: English, Tamil, Hindi, Chinese (learning)</li>
  </ul>
`;
app.appendChild(skills);

// Projects Section
const projects = document.createElement("section");
projects.innerHTML = `
  <h2 style="color:#8e44ad;">Projects</h2>
  <div style="display:grid; gap:10px;">
    <div style="padding:10px; background:#fff; border-radius:8px; box-shadow:0 2px 5px rgba(0,0,0,0.1);">
      <h3>🌟 Student Portfolio Website</h3>
      <p>A personal portfolio built using HTML, CSS, and JavaScript.</p>
    </div>
    <div style="padding:10px; background:#fff; border-radius:8px; box-shadow:0 2px 5px rgba(0,0,0,0.1);">
      <h3>🤖 AI Chatbot</h3>
      <p>A simple chatbot prototype created to help students with FAQs.</p>
    </div>
  </div>
`;
app.appendChild(projects);

// Contact Section
const contact = document.createElement("section");
contact.innerHTML = `
  <h2 style="color:#e67e22;">Contact</h2>
  <p>📧 Email: <a href="mailto:asma@example.com">asma@example.com</a></p>
  <p>🔗 LinkedIn: <a href="#" target="_blank">linkedin.com/in/asma</a></p>
  <p>💼 GitHub: <a href="#" target="_blank">github.com/asma</a></p>
`;
app.appendChild(contact);

// Add everything to body
document.body.appendChild(app);

// Small animation
app.style.opacity = 0;
app.style.transition = "opacity 1s ease-in-out";
setTimeout(() => {
  app.style.opacity = 1;
}, 200);