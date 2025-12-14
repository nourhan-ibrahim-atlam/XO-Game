<div align="center">
  <h1>🎮 XO Game - Tic-Tac-Toe</h1>
  <p><strong>A modern, responsive, and interactive Tic-Tac-Toe game built with vanilla JavaScript and Tailwind CSS</strong></p>
  
  <div style="margin: 20px 0;">
    <a href="https://xo-game-app-atlam.netlify.app/" target="_blank" style="padding: 10px 20px; background: #111827; color: #fff; text-decoration: none; border-radius: 8px; display: inline-block; margin: 5px;">
      <strong>🚀 Play Live Demo</strong>
    </a>
  </div>
</div>

---

## 📋 Table of Contents

<ul>
  <li><a href="#-features">✨ Features</a></li>
  <li><a href="#-technologies-used">🛠️ Technologies Used</a></li>
  <li><a href="#-installation--setup">📥 Installation & Setup</a></li>
  <li><a href="#-how-to-play">🎯 How to Play</a></li>
  <li><a href="#-file-structure">📁 File Structure</a></li>
  <li><a href="#-responsive-design">📱 Responsive Design</a></li>
  <li><a href="#-author">👨‍💻 Nourhan Atlam</a></li>
  <li><a href="#-license">📄 License</a></li>
</ul>

---

## ✨ Features

<table style="width: 100%; text-align: left; border-collapse: collapse;">
  <tr style="background: #f5f5f5;">
    <td style="padding: 12px; border: 1px solid #ddd;"><strong>🎮 Interactive Gameplay</strong></td>
    <td style="padding: 12px; border: 1px solid #ddd;">Play classic Tic-Tac-Toe with instant feedback and smooth animations</td>
  </tr>
  <tr>
    <td style="padding: 12px; border: 1px solid #ddd;"><strong>📊 Score Tracking</strong></td>
    <td style="padding: 12px; border: 1px solid #ddd;">Real-time scorekeeping for both players (X and O)</td>
  </tr>
  <tr style="background: #f5f5f5;">
    <td style="padding: 12px; border: 1px solid #ddd;"><strong>🎨 Beautiful Animations</strong></td>
    <td style="padding: 12px; border: 1px solid #ddd;">Smooth animations with decorative X and O icons that animate throughout gameplay</td>
  </tr>
  <tr>
    <td style="padding: 12px; border: 1px solid #ddd;"><strong>📱 Fully Responsive</strong></td>
    <td style="padding: 12px; border: 1px solid #ddd;">Plays perfectly on all devices - mobile, tablet, and desktop</td>
  </tr>
  <tr style="background: #f5f5f5;">
    <td style="padding: 12px; border: 1px solid #ddd;"><strong>⚡ Draw Detection</strong></td>
    <td style="padding: 12px; border: 1px solid #ddd;">Automatically detects draw situations and alerts players</td>
  </tr>
  <tr>
    <td style="padding: 12px; border: 1px solid #ddd;"><strong>🔄 Reset Game</strong></td>
    <td style="padding: 12px; border: 1px solid #ddd;">Quick reset button to start new games while keeping score history</td>
  </tr>
</table>

---

## 🛠️ Technologies Used

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
  <div style="padding: 15px; background: #f0f0f0; border-radius: 8px;">
    <h4>📄 HTML5</h4>
    <p>Semantic markup with proper SEO meta tags</p>
  </div>
  <div style="padding: 15px; background: #f0f0f0; border-radius: 8px;">
    <h4>🎨 Tailwind CSS</h4>
    <p>Utility-first CSS framework for rapid UI development</p>
  </div>
  <div style="padding: 15px; background: #f0f0f0; border-radius: 8px;">
    <h4>⚙️ Vanilla JavaScript</h4>
    <p>Pure JS with no dependencies for game logic</p>
  </div>
  <div style="padding: 15px; background: #f0f0f0; border-radius: 8px;">
    <h4>🔔 Alertify.js</h4>
    <p>Elegant notifications for game results and status</p>
  </div>
  <div style="padding: 15px; background: #f0f0f0; border-radius: 8px;">
    <h4>🎯 Font Awesome</h4>
    <p>Icon library for beautiful visual elements</p>
  </div>
  <div style="padding: 15px; background: #f0f0f0; border-radius: 8px;">
    <h4>🔤 Google Fonts</h4>
    <p>Tagesschrift font for unique typography</p>
  </div>
</div>

---

## 📥 Installation & Setup

### Prerequisites

- Node.js and npm installed on your machine
- Basic knowledge of the command line

### Steps

<ol style="font-size: 16px; line-height: 1.8;">
  <li><strong>Clone the repository</strong>
    <pre style="background: #f4f4f4; padding: 12px; border-radius: 6px; overflow-x: auto;">
git clone &lt;repository-url&gt;
cd "XO Game"</pre>
  </li>
  
  <li><strong>Install dependencies</strong>
    <pre style="background: #f4f4f4; padding: 12px; border-radius: 6px; overflow-x: auto;">
npm install</pre>
  </li>
  
  <li><strong>Build Tailwind CSS</strong>
    <pre style="background: #f4f4f4; padding: 12px; border-radius: 6px; overflow-x: auto;">
npm run build:css</pre>
    or for watch mode:
    <pre style="background: #f4f4f4; padding: 12px; border-radius: 6px; overflow-x: auto;">
npm run watch:css</pre>
  </li>
  
  <li><strong>Open in browser</strong>
    <p>Simply open <code>index.html</code> in your web browser or use a local server:</p>
    <pre style="background: #f4f4f4; padding: 12px; border-radius: 6px; overflow-x: auto;">
npx live-server</pre>
  </li>
</ol>

---

## 🎯 How to Play

<div style="padding: 20px; background: #fafafa; border-left: 4px solid #111827; border-radius: 4px;">
  <h3>Game Rules</h3>
  <ol style="font-size: 16px; line-height: 1.8; margin-left: 20px;">
    <li>The game is played on a 3x3 grid</li>
    <li>Player X always goes first</li>
    <li>Players alternate placing their mark (X or O) in empty squares</li>
    <li>The first player to get three in a row (horizontal, vertical, or diagonal) wins</li>
    <li>If all squares are filled without a winner, the game is a draw</li>
    <li>Click the <strong>"Reset"</strong> button to start a new game</li>
  </ol>
</div>

---

## 📁 File Structure

<pre style="background: #f4f4f4; padding: 15px; border-radius: 6px; overflow-x: auto; font-size: 14px;">
📦 XO Game
 ┣ 📂 src/
 ┃ ┣ 📄 input.css          (Tailwind directives and custom styles)
 ┃ ┗ 📄 output.css         (Compiled Tailwind CSS)
 ┣ 📂 JS/
 ┃ ┗ 📄 script.js          (Game logic and event handlers)
 ┣ 📄 index.html           (Main HTML file)
 ┣ 📄 tailwind.config.js   (Tailwind configuration)
 ┣ 📄 package.json         (Project dependencies)
 ┗ 📄 README.md            (This file)
</pre>

### File Descriptions

| File                   | Purpose                                                                |
| ---------------------- | ---------------------------------------------------------------------- |
| **index.html**         | Main HTML structure with semantic markup and meta tags for SEO         |
| **script.js**          | Game logic including win detection, draw detection, and score tracking |
| **input.css**          | Tailwind directives and custom keyframe animations                     |
| **output.css**         | Compiled Tailwind CSS (auto-generated)                                 |
| **tailwind.config.js** | Configuration for Tailwind CSS                                         |

---

## 📱 Responsive Design

This project features a mobile-first responsive design that adapts seamlessly to all screen sizes:

<div style="padding: 15px; background: #f0f0f0; border-radius: 6px;">
  <p><strong>🔸 Mobile (< 640px)</strong> - Full-width layout optimized for touch</p>
  <p><strong>🔸 Tablet (640px - 1024px)</strong> - Adjusted spacing and font sizes</p>
  <p><strong>🔸 Desktop (> 1024px)</strong> - Full viewport optimization with premium spacing</p>
</div>

---

## 👨‍💻 Author

<div style="padding: 20px; background: #f5f5f5; border-radius: 8px; text-align: center;">
  <h3>Nourhan Atlam</h3>
  <p>Front End Developer | Game Enthusiast</p>
  <a href="https://xo-game-app-atlam.netlify.app/" target="_blank" style="color: #111827; text-decoration: none; margin: 0 10px;">
    <strong>🎮 Live Demo</strong>
  </a>
</div>

---

## 📄 License

<div style="padding: 15px; background: #fff9e6; border-left: 4px solid #f59e0b; border-radius: 4px;">
  <p>This project is licensed under the <strong>ISC License</strong> - see the package.json file for details.</p>
</div>

---

## 🙌 Contributing

Feel free to fork this project and submit pull requests with improvements!

---

<div align="center" style="margin-top: 30px; padding: 20px; border-top: 2px solid #ddd;">
  <p>⭐ If you enjoy this project, please give it a star!</p>
  <p style="font-size: 14px; color: #666;">Built with ❤️ using Tailwind CSS and Vanilla JavaScript</p>
</div>
