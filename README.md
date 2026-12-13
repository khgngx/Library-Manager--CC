<a id="readme-top"></a>

[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]

<br />
<div align="center">
  <h3 align="center">Library Manager (Cloud Computing Midterm)</h3>

  <p align="center">
    An Express 5 + Handlebars web application backed by MongoDB Atlas, demonstrating Read/Write database user separation and stateless session management.
    <br />
    <a href="https://github.com/khgngx/Library-Manager--CC"><strong>Explore the docs »</strong></a>
    <br />
    <br />
    <a href="https://github.com/khgngx/Library-Manager--CC/issues/new?labels=bug">Report Bug</a>
    &middot;
    <a href="https://github.com/khgngx/Library-Manager--CC/issues/new?labels=enhancement">Request Feature</a>
  </p>
</div>

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
        <li><a href="#project-structure">Project Structure</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contributing">Contributing</a></li>
    <li><a href="#license">License</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#collaborators">Collaborators</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>

## About The Project

Built for the Cloud Computing midterm by **Nguyễn Văn Khang – 23IT121**, this app demonstrates two core cloud architecture patterns:

* **Read/Write Split:** Uses two separate MongoDB Atlas database users — every read query goes through a `read`-only connection, while inserts and updates use a `readWrite` connection.
* **Stateless Application:** Sessions are persisted in MongoDB Atlas via `connect-mongo` (never in process memory), allowing restarts and horizontal scaling.

### Features

* List books sorted by product code and search by exact product code.
* Add/edit books (title, author, price) restricted to the **Writer** account (enforced server-side).
* Product code validation (`121-001` format, prefixed by the last 3 digits of student ID) and automatic VAT calculation (`last digit + 4` = 5% for `23IT121`).
* `/status` endpoint reporting authenticated Atlas users and roles; `/healthz` for uptime checks.

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

### Built With

* [![Node.js][Node-shield]][Node-url]
* [![Express.js][Express-shield]][Express-url]
* [![MongoDB][MongoDB-shield]][MongoDB-url]
* [![Handlebars][Handlebars-shield]][Handlebars-url]

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

### Project Structure

```txt
config/       Atlas connections and per-student rules (code prefix, VAT)
middleware/   Session store, Writer guard, product code validation
models/       Book schema bound to each connection
routes/       Books, account switch, status
views/        Handlebars layout, pages, and partials
server.js     App entry point
```

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Getting Started

### Prerequisites

* Node.js 18+
* A MongoDB Atlas cluster with two database users on the same database: one with `read` role and one with `readWrite` role.

### Installation

1. Clone the repository
   ```sh
   git clone https://github.com/khgngx/Library-Manager--CC.git
   cd Library-Manager--CC
   ```
2. Install dependencies and configure `.env`
   ```sh
   npm install
   cp .env.example .env
   ```
3. Start the server
   ```sh
   npm run dev   # development with nodemon
   npm start     # production
   ```
   Open `http://localhost:3000`. Set `NODE_ENV=production` behind HTTPS so session cookies are marked `secure`.

#### Environment Variables

| Variable | Description |
|---|---|
| `MONGO_READ_URI` | Connection string for the read-only Atlas user |
| `MONGO_WRITE_URI` | Connection string for the read-write Atlas user (also used by session store) |
| `SESSION_SECRET` | Long random string used to sign session cookies |
| `STUDENT_NAME` | Student name displayed in the UI |
| `STUDENT_ID` | Student ID driving product code prefix and VAT rate |
| `PORT` | Port to listen on (default `3000`) |

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Usage

### Routes

| Method | Path | Account | Description |
|---|---|---|---|
| `GET` | `/` | Reader | List books; `?code=121-001` filters by exact code |
| `POST` | `/` | Writer | Add a book |
| `POST` | `/books/:code` | Writer | Update title, author, and price |
| `POST` | `/account` | – | Switch active account (`reader` or `writer`) |
| `GET` | `/status` | – | JSON showing authenticated user and roles per connection |
| `GET` | `/healthz` | – | Returns `ok` |

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Roadmap

- [x] MongoDB Atlas Read/Write connection split
- [x] Stateless sessions via `connect-mongo`
- [x] Server-side Writer role guard & student-ID validation rules
- [x] `/status` and `/healthz` endpoints

See the [open issues](https://github.com/khgngx/Library-Manager--CC/issues) for a full list of proposed features and known issues.

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Contributing

Contributions are welcome!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request


<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## License

No explicit license file is currently included in this repository. Contact the author for usage permissions.

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Contact

Nguyen Van Khang - [@khgngx](https://github.com/khgngx)

Project Link: [https://github.com/khgngx/Library-Manager--CC](https://github.com/khgngx/Library-Manager--CC)

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Collaborators

<p>
  <a href="https://github.com/khgngx"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/khgngx-dark.png"><img src=".github/assets/khgngx-light.png" width="140" alt="Khang (@khgngx)"></picture></a>&nbsp;&nbsp;&nbsp;<a href="https://antigravity.google/"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/anti-dark.png"><img src=".github/assets/anti-light.png" width="140" alt="Anti (Antigravity)"></picture></a>&nbsp;&nbsp;&nbsp;<a href="https://claude.ai/"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/claude-dark.png"><img src=".github/assets/claude-light.png" width="140" alt="Claude (Claude Code)"></picture></a>
</p>

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

## Acknowledgments

* [Express.js](https://expressjs.com/)
* [Mongoose](https://mongoosejs.com/)
* [Best-README-Template](https://github.com/othneildrew/Best-README-Template)

<p align="right"><a href="#readme-top"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/assets/top-dark.svg"><img src=".github/assets/top-light.svg" width="26" height="26" alt="Back to top"></picture></a></p>

[forks-shield]: https://img.shields.io/github/forks/khgngx/Library-Manager--CC.svg?style=for-the-badge
[forks-url]: https://github.com/khgngx/Library-Manager--CC/network/members
[stars-shield]: https://img.shields.io/github/stars/khgngx/Library-Manager--CC.svg?style=for-the-badge
[stars-url]: https://github.com/khgngx/Library-Manager--CC/stargazers
[issues-shield]: https://img.shields.io/github/issues/khgngx/Library-Manager--CC.svg?style=for-the-badge
[issues-url]: https://github.com/khgngx/Library-Manager--CC/issues
[Node-shield]: https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white
[Node-url]: https://nodejs.org/
[Express-shield]: https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white
[Express-url]: https://expressjs.com/
[MongoDB-shield]: https://img.shields.io/badge/MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white
[MongoDB-url]: https://www.mongodb.com/atlas
[Handlebars-shield]: https://img.shields.io/badge/Handlebars-F0772B?style=for-the-badge&logo=handlebarsdotjs&logoColor=white
[Handlebars-url]: https://handlebarsjs.com/
