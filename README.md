# Personal Portfolio

Personal portfolio website of Nicolás Álvarez, a first-year Web Application Development student based in Seville. It brings together the projects I build while I learn, with links to the live demo and the source code of each one.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-lightgrey?style=flat-square)

**Live site:** https://nalvarezdev.github.io/personal-portfolio/

![Hero section of the portfolio](recursos/imagen_foto_hero.png)

## Features

- Sticky navigation bar with anchor links and smooth scrolling.
- Hero section with a short introduction and two calls to action.
- Project cards with stack badges, a live demo link and a link to the source code.
- Responsive layout built with CSS Grid and fluid sizes, from mobile to desktop.
- Dark theme driven by CSS custom properties (colors, type scale and spacing defined as design tokens).
- Reduced motion respected for users who ask for it in their system settings.

## Featured projects

| Project | Description | Stack | Links |
|---|---|---|---|
| MomentumBaby | Web app that generates a random baby name from the parameters you choose, for parents who can't agree on one. | HTML5, CSS3 | [Demo](https://wellm3id08.github.io/MomentumBaby/) · [Code](https://github.com/wellm3id08/MomentumBaby) |

More projects will be added as I finish them.

## Built with

Plain HTML and CSS. There is no framework, no build step and no dependencies to install.

- **HTML5** for the structure, using semantic elements (`header`, `nav`, `main`, `section`, `article`).
- **CSS3** organized with cascade layers (`reset`, `base`, `layout`, `components`, `responsive`).
- **Google Fonts**: Unbounded for headings and Ubuntu for body text.

## Project structure

```text
personal-portfolio/
├── index.html     # Page content
├── style.css      # All the styles
├── recursos/      # Images used by the site
├── LICENSE
└── README.md
```

## Running it locally

No installation is needed.

```bash
git clone https://github.com/nalvarezdev/personal-portfolio.git
cd personal-portfolio
```

Then open `index.html` in your browser, or serve the folder with an extension such as Live Server in Visual Studio Code.

## Roadmap

- [x] Navigation bar and hero section
- [x] Projects section with the first project card
- [ ] Project screenshots inside the cards
- [ ] Technologies section
- [ ] About me section
- [ ] Contact section
- [ ] More projects

## Contact

- Email: nicolasalvareztrabajo@gmail.com
- GitHub: [@nalvarezdev](https://github.com/nalvarezdev)

## License

Released under the [MIT License](LICENSE).
