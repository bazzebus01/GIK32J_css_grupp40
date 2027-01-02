
//selects all elements that have the data-portfolio-content attribute, which will be used as targets for rendering the portfolio content.
//fetches the location for the portfoilio data JSON file relative to the current script's location. 
const contentTargets = document.querySelectorAll("[data-portfolio-content]");
const dataUrl = new URL("../data/portfolio.json", document.currentScript.src);

//en "factory" funktion som skapar ett nytt element med en viss tagg, klass och textinnehåll.
const createElement = (tag, className, text) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
};

//går igenom en lista med detaljer för varje objekt. (label, text från json fil), skapar ett nytt listobjekt för varje detalj och lägger till det i listan.
const appendDetails = (list, details, itemClass, labelClass) => {
  details.forEach(({ label, text }) => {
    const item = createElement("li", itemClass);
    item.append(
      createElement("strong", labelClass, `${label}:`),
      document.createTextNode(` ${text}`)
    );
    list.append(item);
  });
};

//renders the education section by creating a card for each education entry and appending it to the target element. 
//If the featured flag is true, it uses different classes for styling.

//renderar utbildningssektionen genom att skapa ett kort för varje utbildningspost och lägga till det i data-portfolio-content="education".
const renderEducation = (education, target, featured = false) => {
  education.forEach(({ title, institution, details }) => {
    const card = featured ? target : createElement("li", "education__item");
    const heading = createElement(
      "h3",
      featured ? "highlights__subtitle" : "education__title",
      title
    );
    card.append(heading, createElement(
      "p",
      featured ? "highlights__institution" : "education__institution",
      institution
    ));

    const list = createElement(
      "ul",
      featured ? "highlights__list" : "education__details"
    );
    appendDetails(
      list,
      details,
      featured ? "highlights__item" : "education__detail",
      featured ? "highlights__sub-cat" : "education__sub-cat"
    );
    card.append(list);
    if (!featured) target.append(card);
  });
};

//renderar projektsektionen genom att skapa ett kort för varje projektpost och lägga till det i data-portfolio-content="projects".
const renderProject = (project, target, featured = false) => {
  const {
    title,
    role,
    overview,
    architecture,
    outcome
  } = project;
  target.append(
    createElement(
      "h3",
      featured ? "highlights__subtitle" : "projects__title",
      title
    ),
    createElement("p", featured ? "highlights__role" : "projects__role", role),
    createElement(
      "h4",
      featured ? "highlights__section-title" : "projects__section-context",
      "Översikt"
    ),
    createElement(
      "p",
      featured
        ? "highlights__text highlights__text--description"
        : "projects__text projects__text--description",
      overview
    ),
    createElement(
      "h4",
      featured ? "highlights__section-title" : "projects__section-title",
      "Arkitektur & implementation"
    )
  );


//skapar en lista av de arkitekturdetaljer som finns i projektet och lägger till dem i data-portfolio-content="projects".
  const architectureList = createElement(
    "ul",
    featured ? "highlights__list" : "projects__list"
  );
  appendDetails(
    architectureList,
    architecture,
    featured ? "highlights__item" : "projects__list-item",
    featured ? "highlights__sub-cat" : "projects__sub-cat"
  );
  target.append(
    architectureList,
    createElement(
      "h4",
      featured ? "highlights__section-title" : "projects__section-title",
      "Tekniska utmaningar & Resultat"
    ),
    createElement(
      "p",
      featured
        ? "highlights__text highlights__text--outcome"
        : "projects__text projects__text--outcome",
      outcome
    )
  );
};

//läser innehållet från JSON filen och renderar det i de element som har data-portfolio-content attributet. 
// Om det uppstår ett fel vid hämtningen av data, ersätts innehållet med ett felmeddelande.
const renderContent = (data) => {

  //funktion som väljer ett slumpmässigt objekt från en lista, om listan är tom kastas ett felmeddelande.
  const pickRandom = (items) => {
        if (items.length === 0) throw new Error("Cannot select from an empty list.");
        return items[Math.floor(Math.random() * items.length)];
      };

  contentTargets.forEach((target) => {
    const contentType = target.dataset.portfolioContent;
    if (contentType === "education") {
      renderEducation(data.education, target);
    } else if (contentType === "projects") {
      data.projects.forEach((project) => {
        const card = createElement("article", "projects__item");
        renderProject(project, card);
        target.append(card);
      });
    } else if (contentType === "featured-education") {
      //väljer en slumpmässig utbildning från data.education
      const education = pickRandom(data.education);
      if (!education) throw new Error("Featured education entry was not found.");
      renderEducation([education], target, true);

    } else if (contentType === "featured-project") {
      //väljer ett slumpmässigt projekt från data.projects
      const project = pickRandom(data.projects);
      if (!project) throw new Error("Featured project entry was not found.");
      renderProject(project, target, true);
    }
  });
};

//hämtar portföljinnehållet från JSON filen och renderar det i de element som har data-portfolio-content attributet.
const loadPortfolioContent = async () => {
  try {
    //skapar en variabel som innehåller svaret från fetch anropet till dataUrl. Om svaret inte är ok, kastas ett felmeddelande.
    const response = await fetch(dataUrl);
    if (!response.ok) {
      throw new Error(`Portfolio data request failed: ${response.status}`);
    }

    //renderContent funktionen anropas med det hämtade JSON-innehållet som argument. annars fångas eventuella fel och loggas i konsolen, och ett felmeddelande visas på sidan.
    renderContent(await response.json());
  } catch (error) {
    console.error("Could not load portfolio content.", error);
    contentTargets.forEach((target) => {
      target.replaceChildren(
        createElement(
          "p",
          "site-main__title",
          "Innehållet kunde inte laddas. Försök igen senare."
        )
      );
    });
  }
};

if (contentTargets.length > 0) loadPortfolioContent();
