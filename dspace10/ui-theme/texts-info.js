// Texts of the About, FAQ and Disclaimer pages, in the five languages offered.
// English: the AU documents "about AKSP" and "FAQ - AKB" and the revised disclaimer (December 2026), word for word.
// French, Portuguese, Spanish and Arabic are drafts, like texts.js: for review by the AU translation service.
// Layout marks, shown by RichTextComponent (src/app/aksp/rich-text.component.ts):
//   empty line = new paragraph, "## " = heading, "- " = list item, **bold**, [link text](address)
const T = {
  en: {
    about: {
      title: `About the African Union Knowledge Sharing Platform`,
      tagline: `Connecting Knowledge. Informing Decisions. Advancing Africa's Development.`,
      body: `## Overview

The African Union Knowledge Sharing Platform (AKSP) is a continental knowledge initiative of the African Union Commission, managed by the Knowledge Management Unit of the Information and Communication Directorate. It brings together research, policy analysis, publications, development reports and other knowledge resources on Africa through a single, publicly accessible digital platform.

Across Africa and beyond, numerous institutions generate valuable knowledge addressing the continent's development priorities, socioeconomic challenges and emerging opportunities. However, much of this knowledge remains dispersed across institutional websites, repositories and information systems, making it difficult to discover and effectively utilize.

AKSP seeks to bridge this gap by working in collaboration with Regional Economic Communities, academic and research institutions, think tanks, international organizations, development partners and other knowledge-producing institutions.

By connecting knowledge producers with knowledge users, the platform seeks to transform Africa's collective knowledge into a strategic resource for informed decision-making, institutional learning, innovation and sustainable development.

## Our Vision

To become a leading continental gateway to knowledge on Africa, empowering institutions, policymakers, researchers and citizens with the information and evidence needed to advance an integrated, prosperous and peaceful Africa.

## Our Objectives

- Provide a unified platform for discovering publications and knowledge resources from diverse institutions working on Africa's development.
- Support the African Union Commission, Member States, Regional Economic Communities and other stakeholders with reliable knowledge to inform policies, strategies and programmes.
- Facilitate access to research, evidence and development experiences relevant to the aspirations, goals and priorities of Agenda 2063.
- Strengthen partnerships among African and international knowledge-producing institutions, encouraging the exchange of expertise, research findings and best practices.
- Provide greater exposure to African research, scholarship, perspectives and development experiences at continental and global levels.
- Contribute to the long-term accessibility and preservation of knowledge resources for present and future generations.
- Establish a foundation for the systematic collection, documentation, preservation and dissemination of Africa's indigenous knowledge and locally generated content.

## Our Knowledge Collections

The platform brings together a diverse range of knowledge resources covering Africa's development priorities, including:

- Economic development, trade and regional integration
- Peace, security and governance
- Education, science, technology and innovation
- Agriculture, food security and rural development
- Climate change and environmental sustainability
- Health and social development
- Infrastructure, energy and digital transformation
- Gender equality and youth empowerment
- African history, culture and indigenous knowledge
- Agenda 2063 and the Sustainable Development Goals

Knowledge resources are selected in accordance with the platform's collection policy and undergo a review process to ensure their relevance. Publications are systematically organized by thematic area, Member State, geographical region and Agenda 2063 priorities to facilitate discovery and use.

In accordance with intellectual property rights and agreements with contributing institutions, publications are either hosted directly on the platform or made accessible through links to their original sources.

AKSP complements the work of the African Union Archives, which is responsible for preserving the official institutional records and historical documentary heritage of the OAU and AU.

## Partnerships and Institutional Collaboration

The success of AKSP is founded on collaboration. The African Union Commission welcomes partnerships with institutions that produce, manage and disseminate knowledge relevant to Africa.

These include:

- African Union organs and specialized institutions
- Regional Economic Communities
- Member States and national research institutions
- Universities and academic institutions
- Think tanks and policy research organizations
- United Nations agencies and international organizations
- Development partners
- Civil society and professional associations

Through these partnerships, AKSP seeks to establish a sustainable continental knowledge-sharing ecosystem that enhances the visibility, accessibility and impact of knowledge produced by participating institutions.

**We invite knowledge producing institutions to join this initiative and contribute their publications, research and expertise towards building Africa's collective knowledge resources.**

## Who Can Benefit?

AKSP is an open access platform designed to serve:

- African Union Commission officials and staff
- Policymakers and government officials of Member States
- Regional Economic Communities
- Researchers, academics and students
- Development practitioners and international partners
- Journalists and media professionals
- Civil society organizations
- Members of the public interested in Africa's development

## Discover and Explore Knowledge

Users can search for publications using keywords and refine their results by thematic area, Member State, region, publication type, language and publication date.

## Our Journey

The platform was established in 2017 by the Knowledge Management Unit of the African Union Commission as the African Knowledge Base (AKB).

Its evolution into the African Union Knowledge Sharing Platform reflects a broader institutional ambition to move beyond a conventional digital repository towards a collaborative, multilingual and interconnected continental knowledge ecosystem.

The ongoing modernization of the platform aims to enhance knowledge discovery, improve accessibility, expand institutional partnerships and strengthen its alignment with Agenda 2063 and the development priorities of the African continent.`,
      contact: `## Contact and Partnership Opportunities

Institutions interested in contributing publications, establishing partnerships or learning more about the platform are encouraged to contact us.

**Knowledge Management Unit**
Information and Communication Directorate
African Union Commission
Addis Ababa, Ethiopia

**Email:** [km@africanunion.org](mailto:km@africanunion.org)
**Website:** [https://akb.au.int](https://akb.au.int/)

**Together, let us build Africa's collective knowledge to shape the continent's future.**`,
    },
    disclaimer: {
      title: 'Disclaimer',
      text: `Unless explicitly identified as an official publication or record of the African Union (AU), the materials available on this platform are not owned by the African Union. The views and opinions expressed therein are those of the respective authors and do not necessarily reflect the official views or positions of the African Union.

Copyright and other intellectual property rights remain with the respective rights holders, including authors, publishers and institutions. Access to and use of these materials are subject to applicable copyright laws and the terms and conditions established by the respective rights holders.

If you are a rights holder and have any concerns regarding the inclusion, use or attribution of material on this platform, please [contact us](mailto:km@africanunion.org).`,
    },
    faq: {
      title: `Frequently Asked Questions`,
      intro: `Find answers to common questions about the African Union Knowledge Sharing Platform (AKSP), how to discover and access knowledge resources, and how institutions can contribute to Africa's growing knowledge ecosystem.`,
      closing: `Together, we are building Africa's collective knowledge to shape the continent's future.`,
      disclaimer: 'Read the full disclaimer',
      sections: [
        [`About the Platform`, [
          [`What is the African Union Knowledge Sharing Platform (AKSP)?`,
            `AKSP is a continental knowledge-sharing initiative of the African Union Commission that brings together research, policy analysis, publications, development reports and other knowledge resources relating to Africa through a single, publicly accessible digital platform.

It connects knowledge-producing institutions with policymakers, researchers, development practitioners and the wider public.`],
          [`Why was AKSP established?`,
            `Across Africa and beyond, institutions produce valuable knowledge addressing the continent's development priorities and challenges. However, these resources are often dispersed across different websites and information systems.

AKSP was established to bridge this gap by providing a unified gateway to knowledge, promoting institutional collaboration and supporting evidence-based policymaking, research and sustainable development in Africa.`],
          [`Who can use AKSP?`,
            `The platform is accessible to everyone, including:

- African Union Commission officials and staff
- Member States and government institutions
- Regional Economic Communities
- Researchers, academics and students
- International organizations and development partners
- Civil society organizations
- Journalists and media professionals
- Members of the general public`],
          [`Is AKSP free to use?`,
            `Yes. Searching, browsing and accessing publicly available resources on AKSP are free of charge. However, publications hosted on external websites may be subject to the access conditions established by their respective publishers.`],
          [`Who manages AKSP?`,
            `The platform is managed by the Knowledge Management Unit of the Information and Communication Directorate of the African Union Commission, headquartered in Addis Ababa, Ethiopia.`],
          [`How does AKSP contribute to Agenda 2063?`,
            `AKSP facilitates access to research, evidence, policy recommendations and development experiences relevant to the aspirations, goals and priorities of Agenda 2063.

By making knowledge more accessible, the platform supports informed decision-making, institutional learning and the exchange of best practices towards achieving an integrated, prosperous and peaceful Africa.`],
          [`What is the difference between AKSP and the African Union Archives?`,
            `AKSP primarily focuses on discovering and sharing knowledge resources produced by institutions working on Africa's development.

The African Union Archives focuses on preserving the official institutional records and historical documentary heritage of the Organization of African Unity (OAU) and the African Union (AU).

The two platforms complement each other in supporting knowledge discovery, institutional memory and access to information.`],
        ]],
        [`Finding and Accessing Knowledge Resources`, [
          [`What types of publications can I find on AKSP?`,
            `The platform provides access to a diverse range of knowledge resources, including:

- Research publications
- Policy papers and policy briefs
- Development reports
- Working papers
- Technical reports
- Books and institutional publications
- Statistical reports
- Conference and study reports
- Strategies and analytical publications`],
          [`What thematic areas are covered?`,
            `AKSP covers a broad range of themes relevant to Africa's development, including:

- Economic development and regional integration
- Peace, security and governance
- Agriculture and food security
- Education, science, technology and innovation
- Health and social development
- Climate change and environmental sustainability
- Infrastructure, energy and digital transformation
- Gender equality and youth empowerment
- African culture, heritage and indigenous knowledge
- Agenda 2063 and the Sustainable Development Goals`],
          [`How do I search for publications?`,
            `Enter a keyword, publication title, author or topic in the search bar. You can refine your search results using available filters, including thematic area, Member State, region, publication type, language and publication date.

You can also [explore the platform's collections](/community-list) or [browse publications by Member State](/browse/country).`],
          [`Do I need an account to access publications?`,
            `No. Users can search, browse and access publicly available knowledge resources without creating an account or logging in.`],
          [`Can I search for publications about a specific African country or region?`,
            `Yes. Publications can be discovered by Member State or geographical region, enabling users to find knowledge resources relevant to particular countries, regions or continental development priorities.`],
          [`Can I download publications?`,
            `Yes, where the contributing institution has authorized AKSP to host the full publication, users can download the available document directly from the platform.

Where the full document is not hosted on AKSP, users can follow the available link to the original publisher.`],
          [`Why do some publication records not contain a downloadable file?`,
            `Some institutions retain the full publication on their own websites or repositories. In such cases, AKSP provides descriptive information about the publication and, where available, a link to the original source.

Open the publication record and follow the “Source” or “Full text (PDF)” link to access the document.`],
          [`In which languages is AKSP available?`,
            `The platform's user interface is available in English, French, Arabic, Portuguese and Spanish. Users can select their preferred interface language using the language selector at the top of the website.

Publications are generally available in their original languages. Availability in other languages depends on the versions provided by contributing institutions.`],
          [`How can I cite a publication found on AKSP?`,
            `Users should cite the original author or publishing institution, publication title, year of publication and the relevant publication link or persistent identifier, where available.

Publication records provide descriptive information to help users prepare references using their preferred citation style.`],
          [`What should I do if I cannot find a particular publication?`,
            `Try alternative keywords, remove unnecessary search filters or browse relevant collections.

If the publication remains unavailable, you may contact the Knowledge Management Unit to recommend it for consideration or request assistance in identifying relevant resources.`],
        ]],
        [`Partnerships and Institutional Contributions`, [
          [`Who can become a contributing institution?`,
            `AKSP welcomes collaboration with institutions that produce knowledge relevant to Africa, including:

- Regional Economic Communities
- African Union organs and specialized institutions
- Government institutions
- Universities and academic institutions
- Research centers and think tanks
- United Nations agencies and international organizations
- Development partners
- Civil society organizations
- Professional associations`],
          [`Why should our institution contribute to AKSP?`,
            `By contributing to AKSP, institutions become part of a continental knowledge-sharing ecosystem that promotes greater access to African knowledge.

Contributing institutions can benefit from:

- Increased continental and international visibility of their publications.
- Greater accessibility and discoverability of their research.
- Exposure to policymakers, AU officials, researchers and development practitioners.
- Wider dissemination of their institutional knowledge and expertise.
- Opportunities for collaboration and knowledge exchange.
- Support for the long-term accessibility of publications, where agreed.
- Contribution to Africa's development agenda and evidence-based policymaking.`],
          [`Is there a fee for institutions to contribute?`,
            `No. There is no fee for institutions to participate in AKSP or contribute eligible knowledge resources.

The platform promotes institutional collaboration and the dissemination of knowledge in support of Africa's development.`],
          [`How can my institution become a contributing partner?`,
            `Interested institutions are invited to contact the Knowledge Management Unit of the African Union Commission at [km@africanunion.org](mailto:km@africanunion.org).

The Knowledge Management Unit will engage with the institution to discuss its publications, contribution arrangements and potential areas of collaboration.`],
          [`What information should contributing institutions provide?`,
            `Institutions should provide descriptive information about their publications, including:

- Publication title
- Author or publishing institution
- Publication date
- Abstract or summary
- Language
- Relevant keywords or thematic areas, where available
- Original publication link
- Copyright or licensing information, where applicable

Contributing institutions are encouraged to provide full-text digital copies where they have the necessary rights to authorize their hosting and dissemination.`],
          [`Can institutions contribute without transferring their publication files?`,
            `Yes. Institutions may provide descriptive information and links to publications hosted on their own websites or digital repositories.

This enables their knowledge resources to become discoverable through AKSP while allowing them to retain control over their original publications.`],
          [`Can individual researchers contribute publications?`,
            `Individual researchers and authors may recommend relevant publications for consideration by contacting the Knowledge Management Unit.

Inclusion is subject to the platform's collection policy, content review procedures and applicable intellectual property rights.`],
          [`How are publications selected for inclusion?`,
            `Publications are selected and reviewed in accordance with the AKSP collection policy, taking into consideration their relevance to Africa's development priorities, thematic coverage, source, accessibility and applicable intellectual property rights.

Accepted resources are organized to facilitate their discovery and use.`],
          [`Can a contributing institution request updates to its publications?`,
            `Yes. Contributing institutions may contact the Knowledge Management Unit to request corrections to publication information, updated versions of documents or replacement of outdated publication links.`],
        ]],
        [`Copyright, Content Quality and Responsible Use`, [
          [`Who owns the copyright of publications available on AKSP?`,
            `Copyright remains with the respective authors, publishers or rights holders unless otherwise specified.

The inclusion of a publication on AKSP does not transfer its intellectual property rights to the African Union Commission.`],
          [`Can I reproduce or redistribute publications found on AKSP?`,
            `The reproduction, redistribution and reuse of publications are subject to the copyright, licensing and usage conditions established by their respective rights holders.

Users are encouraged to consult the licensing information associated with each publication and obtain permission where required.`],
          [`Does inclusion on AKSP constitute endorsement by the African Union?`,
            `No. The inclusion of publications on AKSP is intended to facilitate knowledge sharing, research and informed dialogue.

The views, findings and recommendations expressed in individual publications are those of their respective authors or publishing institutions and do not necessarily reflect the official positions of the African Union or the African Union Commission.`],
          [`Does AKSP verify the accuracy of every publication?`,
            `Publications undergo a selection and review process for inclusion in the platform. However, the authors and publishing institutions remain responsible for the accuracy, methodology, findings and conclusions of their respective publications.

Users are encouraged to critically evaluate information and consult additional sources where appropriate.`],
          [`How can I report a copyright concern or incorrect publication information?`,
            `Users and rights holders may report copyright concerns, inaccurate publication descriptions, broken links or other content-related issues by contacting [km@africanunion.org](mailto:km@africanunion.org).

Please include the publication title, its link on AKSP and a description of the issue.`],
        ]],
        [`Accessibility, Technical Support and Contact`, [
          [`Can I access AKSP using a mobile device?`,
            `AKSP can be accessed through a web browser on desktop computers, laptops, tablets and smartphones.`],
          [`Does the platform provide accessibility features?`,
            `AKSP is committed to promoting inclusive access to knowledge resources. Users can explore the available [accessibility settings](/info/accessibility) to support their browsing experience.

The accessibility of individual publications may vary depending on the format and quality of the documents provided by contributing institutions.`],
          [`What should I do if a publication link does not work?`,
            `Please report broken links to the Knowledge Management Unit, providing the publication title and the link to its record on AKSP.

This will assist the team in reviewing and updating the relevant publication information.`],
          [`How can I recommend a new publication or institution?`,
            `Users are encouraged to recommend relevant publications, research institutions, think tanks and other potential knowledge partners.

Recommendations can be submitted to the Knowledge Management Unit at [km@africanunion.org](mailto:km@africanunion.org).`],
          [`How can I provide feedback or request assistance?`,
            `The Knowledge Management Unit welcomes feedback, suggestions and enquiries that contribute to improving the platform and expanding its knowledge collections.

**Knowledge Management Unit**
Information and Communication Directorate
African Union Commission
Addis Ababa, Ethiopia

**Email:** [km@africanunion.org](mailto:km@africanunion.org)
**Website:** [https://akb.au.int](https://akb.au.int/)
**Office hours:** Monday to Friday, 08:00-17:00 (Addis Ababa time)`],
        ]],
      ],
    },
  },
  fr: {
    about: {
      title: `À propos de la Plateforme de partage des connaissances de l'Union africaine`,
      tagline: `Relier les connaissances. Éclairer les décisions. Faire avancer le développement de l'Afrique.`,
      body: `## Présentation

La Plateforme de partage des connaissances de l'Union africaine (AKSP) est une initiative continentale de la Commission de l'Union africaine consacrée aux connaissances, gérée par l'Unité de gestion des connaissances de la Direction de l'information et de la communication. Elle réunit des travaux de recherche, des analyses politiques, des publications, des rapports sur le développement et d'autres ressources documentaires sur l'Afrique au sein d'une plateforme numérique unique et accessible au public.

En Afrique et ailleurs, de nombreuses institutions produisent des connaissances précieuses sur les priorités de développement du continent, ses défis socioéconomiques et les possibilités qui s'offrent à lui. Une grande partie de ces connaissances reste toutefois dispersée entre des sites web, des dépôts et des systèmes d'information institutionnels, ce qui les rend difficiles à trouver et à exploiter efficacement.

AKSP cherche à combler cette lacune en collaborant avec les Communautés économiques régionales, les institutions universitaires et de recherche, les groupes de réflexion, les organisations internationales, les partenaires au développement et d'autres institutions productrices de connaissances.

En reliant ceux qui produisent les connaissances à ceux qui les utilisent, la plateforme entend faire du savoir collectif de l'Afrique une ressource stratégique au service de décisions éclairées, de l'apprentissage institutionnel, de l'innovation et du développement durable.

## Notre vision

Devenir un portail continental de premier plan vers les connaissances sur l'Afrique, en donnant aux institutions, aux décideurs, aux chercheurs et aux citoyens les informations et les données probantes nécessaires pour faire progresser une Afrique intégrée, prospère et pacifique.

## Nos objectifs

- Offrir une plateforme unifiée pour découvrir les publications et les ressources documentaires de diverses institutions œuvrant au développement de l'Afrique.
- Fournir à la Commission de l'Union africaine, aux États membres, aux Communautés économiques régionales et aux autres parties prenantes des connaissances fiables pour éclairer les politiques, les stratégies et les programmes.
- Faciliter l'accès aux travaux de recherche, aux données probantes et aux expériences de développement en rapport avec les aspirations, les objectifs et les priorités de l'Agenda 2063.
- Renforcer les partenariats entre les institutions africaines et internationales productrices de connaissances, en encourageant l'échange d'expertise, de résultats de recherche et de bonnes pratiques.
- Donner une plus grande visibilité à la recherche, aux travaux universitaires, aux points de vue et aux expériences de développement africains aux niveaux continental et mondial.
- Contribuer à l'accessibilité à long terme et à la préservation des ressources documentaires pour les générations présentes et futures.
- Jeter les bases de la collecte, de la documentation, de la préservation et de la diffusion systématiques des savoirs autochtones de l'Afrique et des contenus produits localement.

## Nos collections

La plateforme réunit un large éventail de ressources documentaires couvrant les priorités de développement de l'Afrique, notamment :

- Développement économique, commerce et intégration régionale
- Paix, sécurité et gouvernance
- Éducation, science, technologie et innovation
- Agriculture, sécurité alimentaire et développement rural
- Changement climatique et durabilité environnementale
- Santé et développement social
- Infrastructures, énergie et transformation numérique
- Égalité des genres et autonomisation des jeunes
- Histoire, culture et savoirs autochtones africains
- Agenda 2063 et Objectifs de développement durable

Les ressources sont sélectionnées conformément à la politique de collection de la plateforme et font l'objet d'un processus d'examen visant à garantir leur pertinence. Les publications sont classées de façon systématique par domaine thématique, État membre, région géographique et priorité de l'Agenda 2063 afin d'en faciliter la découverte et l'utilisation.

Dans le respect des droits de propriété intellectuelle et des accords conclus avec les institutions contributrices, les publications sont soit hébergées directement sur la plateforme, soit accessibles par des liens vers leur source d'origine.

AKSP complète le travail des Archives de l'Union africaine, chargées de préserver les documents institutionnels officiels et le patrimoine documentaire historique de l'OUA et de l'UA.

## Partenariats et collaboration institutionnelle

La réussite d'AKSP repose sur la collaboration. La Commission de l'Union africaine accueille favorablement les partenariats avec les institutions qui produisent, gèrent et diffusent des connaissances utiles à l'Afrique.

Il s'agit notamment des :

- Organes et institutions spécialisées de l'Union africaine
- Communautés économiques régionales
- États membres et institutions nationales de recherche
- Universités et établissements universitaires
- Groupes de réflexion et organismes de recherche sur les politiques
- Agences des Nations Unies et organisations internationales
- Partenaires au développement
- Organisations de la société civile et associations professionnelles

Par ces partenariats, AKSP cherche à établir un écosystème continental durable de partage des connaissances, qui renforce la visibilité, l'accessibilité et l'impact des connaissances produites par les institutions participantes.

**Nous invitons les institutions productrices de connaissances à rejoindre cette initiative et à apporter leurs publications, leurs recherches et leur expertise afin de constituer les ressources collectives de connaissances de l'Afrique.**

## À qui s'adresse la plateforme ?

AKSP est une plateforme en libre accès conçue pour :

- Les responsables et le personnel de la Commission de l'Union africaine
- Les décideurs et les fonctionnaires des États membres
- Les Communautés économiques régionales
- Les chercheurs, les universitaires et les étudiants
- Les praticiens du développement et les partenaires internationaux
- Les journalistes et les professionnels des médias
- Les organisations de la société civile
- Les membres du public intéressés par le développement de l'Afrique

## Découvrir et explorer les connaissances

Les utilisateurs peuvent rechercher des publications par mots-clés et affiner les résultats par domaine thématique, État membre, région, type de publication, langue et date de publication.

## Notre parcours

La plateforme a été créée en 2017 par l'Unité de gestion des connaissances de la Commission de l'Union africaine sous le nom d'African Knowledge Base (AKB).

Son évolution vers la Plateforme de partage des connaissances de l'Union africaine traduit une ambition institutionnelle plus large : dépasser le dépôt numérique classique pour bâtir un écosystème continental de connaissances collaboratif, multilingue et interconnecté.

La modernisation en cours de la plateforme vise à faciliter la découverte des connaissances, à améliorer l'accessibilité, à élargir les partenariats institutionnels et à renforcer son alignement sur l'Agenda 2063 et les priorités de développement du continent africain.`,
      contact: `## Contact et possibilités de partenariat

Les institutions qui souhaitent proposer des publications, établir des partenariats ou en savoir plus sur la plateforme sont invitées à nous contacter.

**Unité de gestion des connaissances**
Direction de l'information et de la communication
Commission de l'Union africaine
Addis-Abeba, Éthiopie

**E-mail :** [km@africanunion.org](mailto:km@africanunion.org)
**Site web :** [https://akb.au.int](https://akb.au.int/)

**Ensemble, bâtissons le savoir collectif de l'Afrique pour façonner l'avenir du continent.**`,
    },
    disclaimer: {
      title: 'Avertissement',
      text: `Sauf s'ils sont expressément identifiés comme une publication ou un document officiel de l'Union africaine (UA), les documents disponibles sur cette plateforme ne sont pas la propriété de l'Union africaine. Les points de vue et opinions qui y sont exprimés sont ceux de leurs auteurs respectifs et ne reflètent pas nécessairement les vues ou positions officielles de l'Union africaine.

Le droit d'auteur et les autres droits de propriété intellectuelle restent la propriété de leurs titulaires respectifs, notamment les auteurs, les éditeurs et les institutions. L'accès à ces documents et leur utilisation sont soumis aux lois applicables sur le droit d'auteur ainsi qu'aux conditions fixées par les titulaires de droits respectifs.

Si vous êtes titulaire de droits et avez des préoccupations concernant l'inclusion, l'utilisation ou l'attribution d'un document sur cette plateforme, veuillez [nous contacter](mailto:km@africanunion.org).`,
    },
    faq: {
      title: `Questions fréquentes`,
      intro: `Trouvez les réponses aux questions courantes sur la Plateforme de partage des connaissances de l'Union africaine (AKSP), sur la manière de trouver et de consulter les ressources, et sur la façon dont les institutions peuvent contribuer à l'écosystème croissant des connaissances de l'Afrique.`,
      closing: `Ensemble, nous bâtissons le savoir collectif de l'Afrique pour façonner l'avenir du continent.`,
      disclaimer: `Lire l'avertissement complet`,
      sections: [
        [`À propos de la plateforme`, [
          [`Qu'est-ce que la Plateforme de partage des connaissances de l'Union africaine (AKSP) ?`,
            `AKSP est une initiative continentale de partage des connaissances de la Commission de l'Union africaine. Elle réunit des travaux de recherche, des analyses politiques, des publications, des rapports sur le développement et d'autres ressources documentaires relatives à l'Afrique au sein d'une plateforme numérique unique et accessible au public.

Elle met en relation les institutions productrices de connaissances avec les décideurs, les chercheurs, les praticiens du développement et le grand public.`],
          [`Pourquoi AKSP a-t-elle été créée ?`,
            `En Afrique et ailleurs, des institutions produisent des connaissances précieuses sur les priorités et les défis de développement du continent. Ces ressources sont toutefois souvent dispersées entre différents sites web et systèmes d'information.

AKSP a été créée pour combler cette lacune en offrant un point d'accès unifié aux connaissances, en favorisant la collaboration institutionnelle et en soutenant l'élaboration de politiques fondées sur des données probantes, la recherche et le développement durable en Afrique.`],
          [`Qui peut utiliser AKSP ?`,
            `La plateforme est accessible à tous, notamment :

- Les responsables et le personnel de la Commission de l'Union africaine
- Les États membres et les institutions publiques
- Les Communautés économiques régionales
- Les chercheurs, les universitaires et les étudiants
- Les organisations internationales et les partenaires au développement
- Les organisations de la société civile
- Les journalistes et les professionnels des médias
- Le grand public`],
          [`L'utilisation d'AKSP est-elle gratuite ?`,
            `Oui. La recherche, la navigation et l'accès aux ressources publiques d'AKSP sont gratuits. Les publications hébergées sur des sites externes peuvent toutefois être soumises aux conditions d'accès fixées par leurs éditeurs respectifs.`],
          [`Qui gère AKSP ?`,
            `La plateforme est gérée par l'Unité de gestion des connaissances de la Direction de l'information et de la communication de la Commission de l'Union africaine, dont le siège est à Addis-Abeba, en Éthiopie.`],
          [`Comment AKSP contribue-t-elle à l'Agenda 2063 ?`,
            `AKSP facilite l'accès aux travaux de recherche, aux données probantes, aux recommandations politiques et aux expériences de développement en rapport avec les aspirations, les objectifs et les priorités de l'Agenda 2063.

En rendant les connaissances plus accessibles, la plateforme favorise la prise de décisions éclairées, l'apprentissage institutionnel et l'échange de bonnes pratiques en vue de parvenir à une Afrique intégrée, prospère et pacifique.`],
          [`Quelle est la différence entre AKSP et les Archives de l'Union africaine ?`,
            `AKSP se consacre principalement à la découverte et au partage des ressources documentaires produites par des institutions œuvrant au développement de l'Afrique.

Les Archives de l'Union africaine se consacrent à la préservation des documents institutionnels officiels et du patrimoine documentaire historique de l'Organisation de l'unité africaine (OUA) et de l'Union africaine (UA).

Les deux plateformes se complètent pour favoriser la découverte des connaissances, la mémoire institutionnelle et l'accès à l'information.`],
        ]],
        [`Trouver et consulter les ressources`, [
          [`Quels types de publications puis-je trouver sur AKSP ?`,
            `La plateforme donne accès à un large éventail de ressources documentaires, notamment :

- Publications de recherche
- Documents d'orientation et notes politiques
- Rapports sur le développement
- Documents de travail
- Rapports techniques
- Livres et publications institutionnelles
- Rapports statistiques
- Rapports de conférences et d'études
- Stratégies et publications analytiques`],
          [`Quels domaines thématiques sont couverts ?`,
            `AKSP couvre un large éventail de thèmes liés au développement de l'Afrique, notamment :

- Développement économique et intégration régionale
- Paix, sécurité et gouvernance
- Agriculture et sécurité alimentaire
- Éducation, science, technologie et innovation
- Santé et développement social
- Changement climatique et durabilité environnementale
- Infrastructures, énergie et transformation numérique
- Égalité des genres et autonomisation des jeunes
- Culture, patrimoine et savoirs autochtones africains
- Agenda 2063 et Objectifs de développement durable`],
          [`Comment rechercher des publications ?`,
            `Saisissez un mot-clé, un titre de publication, un auteur ou un sujet dans la barre de recherche. Vous pouvez affiner les résultats à l'aide des filtres disponibles : domaine thématique, État membre, région, type de publication, langue et date de publication.

Vous pouvez aussi [explorer les collections de la plateforme](/community-list) ou [parcourir les publications par État membre](/browse/country).`],
          [`Ai-je besoin d'un compte pour accéder aux publications ?`,
            `Non. Les utilisateurs peuvent rechercher, parcourir et consulter les ressources publiques sans créer de compte ni se connecter.`],
          [`Puis-je rechercher des publications sur un pays africain ou une région en particulier ?`,
            `Oui. Les publications peuvent être trouvées par État membre ou par région géographique, ce qui permet de repérer les ressources relatives à un pays, à une région ou à des priorités continentales de développement.`],
          [`Puis-je télécharger des publications ?`,
            `Oui. Lorsque l'institution contributrice a autorisé AKSP à héberger la publication intégrale, les utilisateurs peuvent télécharger le document disponible directement depuis la plateforme.

Lorsque le document intégral n'est pas hébergé sur AKSP, ils peuvent suivre le lien disponible vers l'éditeur d'origine.`],
          [`Pourquoi certaines notices ne contiennent-elles pas de fichier téléchargeable ?`,
            `Certaines institutions conservent la publication intégrale sur leur propre site web ou dépôt. Dans ce cas, AKSP fournit une description de la publication et, lorsqu'il est disponible, un lien vers la source d'origine.

Ouvrez la notice de la publication et suivez le lien « Source » ou « Texte intégral (PDF) » pour accéder au document.`],
          [`Dans quelles langues AKSP est-elle disponible ?`,
            `L'interface de la plateforme est disponible en anglais, français, arabe, portugais et espagnol. Les utilisateurs peuvent choisir leur langue à l'aide du sélecteur de langue en haut du site.

Les publications sont généralement disponibles dans leur langue d'origine. Leur disponibilité dans d'autres langues dépend des versions fournies par les institutions contributrices.`],
          [`Comment citer une publication trouvée sur AKSP ?`,
            `Les utilisateurs doivent citer l'auteur ou l'institution éditrice d'origine, le titre de la publication, l'année de publication et le lien correspondant ou l'identifiant pérenne, lorsqu'il est disponible.

Les notices fournissent des informations descriptives qui aident à préparer les références dans le style de citation de son choix.`],
          [`Que faire si je ne trouve pas une publication ?`,
            `Essayez d'autres mots-clés, supprimez les filtres de recherche inutiles ou parcourez les collections pertinentes.

Si la publication reste introuvable, vous pouvez contacter l'Unité de gestion des connaissances pour la recommander ou pour demander de l'aide afin de trouver des ressources pertinentes.`],
        ]],
        [`Partenariats et contributions institutionnelles`, [
          [`Qui peut devenir une institution contributrice ?`,
            `AKSP accueille favorablement la collaboration avec les institutions qui produisent des connaissances utiles à l'Afrique, notamment :

- Communautés économiques régionales
- Organes et institutions spécialisées de l'Union africaine
- Institutions publiques
- Universités et établissements universitaires
- Centres de recherche et groupes de réflexion
- Agences des Nations Unies et organisations internationales
- Partenaires au développement
- Organisations de la société civile
- Associations professionnelles`],
          [`Pourquoi notre institution devrait-elle contribuer à AKSP ?`,
            `En contribuant à AKSP, les institutions rejoignent un écosystème continental de partage des connaissances qui favorise un meilleur accès au savoir africain.

Les institutions contributrices peuvent bénéficier :

- D'une visibilité continentale et internationale accrue de leurs publications.
- D'une meilleure accessibilité de leurs recherches, plus faciles à trouver.
- D'une exposition auprès des décideurs, des responsables de l'UA, des chercheurs et des praticiens du développement.
- D'une diffusion plus large de leurs connaissances et de leur expertise institutionnelles.
- De possibilités de collaboration et d'échange de connaissances.
- D'un appui à l'accessibilité à long terme des publications, lorsque cela est convenu.
- D'une contribution au programme de développement de l'Afrique et à l'élaboration de politiques fondées sur des données probantes.`],
          [`La contribution est-elle payante pour les institutions ?`,
            `Non. Aucun frais n'est demandé aux institutions pour participer à AKSP ou pour proposer des ressources admissibles.

La plateforme encourage la collaboration institutionnelle et la diffusion des connaissances au service du développement de l'Afrique.`],
          [`Comment mon institution peut-elle devenir partenaire contributeur ?`,
            `Les institutions intéressées sont invitées à contacter l'Unité de gestion des connaissances de la Commission de l'Union africaine à l'adresse [km@africanunion.org](mailto:km@africanunion.org).

L'Unité de gestion des connaissances échangera avec l'institution sur ses publications, les modalités de contribution et les domaines de collaboration possibles.`],
          [`Quelles informations les institutions contributrices doivent-elles fournir ?`,
            `Les institutions doivent fournir des informations descriptives sur leurs publications, notamment :

- Titre de la publication
- Auteur ou institution éditrice
- Date de publication
- Résumé
- Langue
- Mots-clés ou domaines thématiques pertinents, si disponibles
- Lien vers la publication d'origine
- Informations sur le droit d'auteur ou la licence, le cas échéant

Les institutions contributrices sont encouragées à fournir des copies numériques en texte intégral lorsqu'elles disposent des droits nécessaires pour en autoriser l'hébergement et la diffusion.`],
          [`Les institutions peuvent-elles contribuer sans transférer leurs fichiers ?`,
            `Oui. Les institutions peuvent fournir des informations descriptives et des liens vers des publications hébergées sur leurs propres sites web ou dépôts numériques.

Leurs ressources peuvent ainsi être trouvées sur AKSP, tandis qu'elles gardent le contrôle de leurs publications d'origine.`],
          [`Les chercheurs individuels peuvent-ils proposer des publications ?`,
            `Les chercheurs et auteurs individuels peuvent recommander des publications pertinentes en contactant l'Unité de gestion des connaissances.

L'inclusion est soumise à la politique de collection de la plateforme, aux procédures d'examen du contenu et aux droits de propriété intellectuelle applicables.`],
          [`Comment les publications sont-elles sélectionnées ?`,
            `Les publications sont sélectionnées et examinées conformément à la politique de collection d'AKSP, en tenant compte de leur pertinence pour les priorités de développement de l'Afrique, de leur couverture thématique, de leur source, de leur accessibilité et des droits de propriété intellectuelle applicables.

Les ressources acceptées sont classées de manière à en faciliter la découverte et l'utilisation.`],
          [`Une institution contributrice peut-elle demander la mise à jour de ses publications ?`,
            `Oui. Les institutions contributrices peuvent contacter l'Unité de gestion des connaissances pour demander la correction des informations sur une publication, la mise en ligne de versions actualisées ou le remplacement de liens obsolètes.`],
        ]],
        [`Droit d'auteur, qualité du contenu et utilisation responsable`, [
          [`À qui appartient le droit d'auteur des publications disponibles sur AKSP ?`,
            `Sauf indication contraire, le droit d'auteur reste la propriété des auteurs, éditeurs ou titulaires de droits respectifs.

L'inclusion d'une publication sur AKSP ne transfère pas ses droits de propriété intellectuelle à la Commission de l'Union africaine.`],
          [`Puis-je reproduire ou redistribuer des publications trouvées sur AKSP ?`,
            `La reproduction, la redistribution et la réutilisation des publications sont soumises aux conditions de droit d'auteur, de licence et d'utilisation fixées par leurs titulaires de droits respectifs.

Les utilisateurs sont invités à consulter les informations de licence associées à chaque publication et à obtenir une autorisation lorsque cela est nécessaire.`],
          [`L'inclusion sur AKSP vaut-elle approbation par l'Union africaine ?`,
            `Non. L'inclusion de publications sur AKSP vise à faciliter le partage des connaissances, la recherche et un dialogue éclairé.

Les points de vue, conclusions et recommandations exprimés dans chaque publication sont ceux de leurs auteurs ou institutions éditrices respectifs et ne reflètent pas nécessairement les positions officielles de l'Union africaine ou de la Commission de l'Union africaine.`],
          [`AKSP vérifie-t-elle l'exactitude de chaque publication ?`,
            `Les publications font l'objet d'un processus de sélection et d'examen avant leur inclusion dans la plateforme. Les auteurs et les institutions éditrices restent toutefois responsables de l'exactitude, de la méthodologie, des résultats et des conclusions de leurs publications respectives.

Les utilisateurs sont encouragés à évaluer les informations de manière critique et à consulter d'autres sources si nécessaire.`],
          [`Comment signaler un problème de droit d'auteur ou une information erronée sur une publication ?`,
            `Les utilisateurs et les titulaires de droits peuvent signaler les problèmes de droit d'auteur, les descriptions inexactes, les liens rompus ou tout autre problème lié au contenu en écrivant à [km@africanunion.org](mailto:km@africanunion.org).

Veuillez indiquer le titre de la publication, son lien sur AKSP et une description du problème.`],
        ]],
        [`Accessibilité, assistance technique et contact`, [
          [`Puis-je accéder à AKSP depuis un appareil mobile ?`,
            `AKSP est accessible depuis un navigateur web sur les ordinateurs de bureau, les ordinateurs portables, les tablettes et les smartphones.`],
          [`La plateforme propose-t-elle des fonctions d'accessibilité ?`,
            `AKSP s'engage à promouvoir un accès inclusif aux ressources documentaires. Les utilisateurs peuvent consulter les [paramètres d'accessibilité](/info/accessibility) disponibles pour faciliter leur navigation.

L'accessibilité de chaque publication peut varier selon le format et la qualité des documents fournis par les institutions contributrices.`],
          [`Que faire si le lien d'une publication ne fonctionne pas ?`,
            `Veuillez signaler les liens rompus à l'Unité de gestion des connaissances, en indiquant le titre de la publication et le lien vers sa notice sur AKSP.

Cela aidera l'équipe à vérifier et à mettre à jour les informations concernées.`],
          [`Comment recommander une nouvelle publication ou institution ?`,
            `Les utilisateurs sont encouragés à recommander des publications pertinentes, des institutions de recherche, des groupes de réflexion et d'autres partenaires potentiels.

Les recommandations peuvent être envoyées à l'Unité de gestion des connaissances à l'adresse [km@africanunion.org](mailto:km@africanunion.org).`],
          [`Comment donner mon avis ou demander de l'aide ?`,
            `L'Unité de gestion des connaissances accueille volontiers les avis, suggestions et questions qui contribuent à améliorer la plateforme et à enrichir ses collections.

**Unité de gestion des connaissances**
Direction de l'information et de la communication
Commission de l'Union africaine
Addis-Abeba, Éthiopie

**E-mail :** [km@africanunion.org](mailto:km@africanunion.org)
**Site web :** [https://akb.au.int](https://akb.au.int/)
**Horaires :** du lundi au vendredi, 08h00-17h00 (heure d'Addis-Abeba)`],
        ]],
      ],
    },
  },
  pt: {
    about: {
      title: `Sobre a Plataforma de Partilha de Conhecimento da União Africana`,
      tagline: `Ligar o conhecimento. Informar as decisões. Promover o desenvolvimento de África.`,
      body: `## Visão geral

A Plataforma de Partilha de Conhecimento da União Africana (AKSP) é uma iniciativa continental de conhecimento da Comissão da União Africana, gerida pela Unidade de Gestão do Conhecimento da Direção de Informação e Comunicação. Reúne investigação, análise política, publicações, relatórios de desenvolvimento e outros recursos de conhecimento sobre África numa única plataforma digital de acesso público.

Em África e fora dela, numerosas instituições geram conhecimento valioso sobre as prioridades de desenvolvimento do continente, os seus desafios socioeconómicos e as oportunidades emergentes. No entanto, grande parte desse conhecimento continua dispersa por sites, repositórios e sistemas de informação institucionais, o que torna difícil encontrá-lo e utilizá-lo de forma eficaz.

O AKSP procura colmatar esta lacuna trabalhando em colaboração com as Comunidades Económicas Regionais, instituições académicas e de investigação, centros de reflexão, organizações internacionais, parceiros de desenvolvimento e outras instituições produtoras de conhecimento.

Ao ligar quem produz conhecimento a quem o utiliza, a plataforma procura transformar o conhecimento coletivo de África num recurso estratégico para a tomada de decisões informadas, a aprendizagem institucional, a inovação e o desenvolvimento sustentável.

## A nossa visão

Tornar-se um portal continental de referência para o conhecimento sobre África, dotando instituições, decisores políticos, investigadores e cidadãos da informação e das evidências necessárias para fazer avançar uma África integrada, próspera e pacífica.

## Os nossos objetivos

- Oferecer uma plataforma unificada para descobrir publicações e recursos de conhecimento de diversas instituições que trabalham no desenvolvimento de África.
- Apoiar a Comissão da União Africana, os Estados-Membros, as Comunidades Económicas Regionais e outras partes interessadas com conhecimento fiável para fundamentar políticas, estratégias e programas.
- Facilitar o acesso a investigação, evidências e experiências de desenvolvimento relevantes para as aspirações, os objetivos e as prioridades da Agenda 2063.
- Reforçar as parcerias entre instituições africanas e internacionais produtoras de conhecimento, incentivando o intercâmbio de competências, resultados de investigação e boas práticas.
- Dar maior visibilidade à investigação, à produção académica, às perspetivas e às experiências de desenvolvimento africanas a nível continental e mundial.
- Contribuir para a acessibilidade a longo prazo e a preservação dos recursos de conhecimento para as gerações presentes e futuras.
- Criar uma base para a recolha, documentação, preservação e divulgação sistemáticas dos saberes indígenas de África e dos conteúdos produzidos localmente.

## As nossas coleções de conhecimento

A plataforma reúne uma gama diversificada de recursos de conhecimento que abrangem as prioridades de desenvolvimento de África, incluindo:

- Desenvolvimento económico, comércio e integração regional
- Paz, segurança e governação
- Educação, ciência, tecnologia e inovação
- Agricultura, segurança alimentar e desenvolvimento rural
- Alterações climáticas e sustentabilidade ambiental
- Saúde e desenvolvimento social
- Infraestruturas, energia e transformação digital
- Igualdade de género e capacitação dos jovens
- História, cultura e saberes indígenas africanos
- Agenda 2063 e Objetivos de Desenvolvimento Sustentável

Os recursos de conhecimento são selecionados de acordo com a política de coleção da plataforma e passam por um processo de revisão que garante a sua relevância. As publicações são organizadas de forma sistemática por área temática, Estado-Membro, região geográfica e prioridades da Agenda 2063, para facilitar a sua descoberta e utilização.

De acordo com os direitos de propriedade intelectual e os acordos com as instituições contribuidoras, as publicações são alojadas diretamente na plataforma ou disponibilizadas através de ligações às suas fontes originais.

O AKSP complementa o trabalho dos Arquivos da União Africana, responsáveis por preservar os registos institucionais oficiais e o património documental histórico da OUA e da UA.

## Parcerias e colaboração institucional

O sucesso do AKSP assenta na colaboração. A Comissão da União Africana acolhe parcerias com instituições que produzem, gerem e divulgam conhecimento relevante para África.

Entre elas contam-se:

- Órgãos e instituições especializadas da União Africana
- Comunidades Económicas Regionais
- Estados-Membros e instituições nacionais de investigação
- Universidades e instituições académicas
- Centros de reflexão e organizações de investigação política
- Agências das Nações Unidas e organizações internacionais
- Parceiros de desenvolvimento
- Sociedade civil e associações profissionais

Através destas parcerias, o AKSP procura estabelecer um ecossistema continental sustentável de partilha de conhecimento, que reforce a visibilidade, a acessibilidade e o impacto do conhecimento produzido pelas instituições participantes.

**Convidamos as instituições produtoras de conhecimento a aderir a esta iniciativa e a contribuir com as suas publicações, investigação e competências para construir os recursos coletivos de conhecimento de África.**

## Quem pode beneficiar?

O AKSP é uma plataforma de acesso aberto concebida para servir:

- Responsáveis e pessoal da Comissão da União Africana
- Decisores políticos e funcionários governamentais dos Estados-Membros
- Comunidades Económicas Regionais
- Investigadores, académicos e estudantes
- Profissionais do desenvolvimento e parceiros internacionais
- Jornalistas e profissionais da comunicação social
- Organizações da sociedade civil
- Membros do público interessados no desenvolvimento de África

## Descobrir e explorar o conhecimento

Os utilizadores podem pesquisar publicações por palavras-chave e refinar os resultados por área temática, Estado-Membro, região, tipo de publicação, língua e data de publicação.

## O nosso percurso

A plataforma foi criada em 2017 pela Unidade de Gestão do Conhecimento da Comissão da União Africana como African Knowledge Base (AKB).

A sua evolução para a Plataforma de Partilha de Conhecimento da União Africana reflete uma ambição institucional mais ampla de ir além de um repositório digital convencional, rumo a um ecossistema continental de conhecimento colaborativo, multilingue e interligado.

A modernização em curso da plataforma visa melhorar a descoberta de conhecimento e a acessibilidade, alargar as parcerias institucionais e reforçar o seu alinhamento com a Agenda 2063 e as prioridades de desenvolvimento do continente africano.`,
      contact: `## Contacto e oportunidades de parceria

As instituições interessadas em contribuir com publicações, estabelecer parcerias ou saber mais sobre a plataforma são convidadas a contactar-nos.

**Unidade de Gestão do Conhecimento**
Direção de Informação e Comunicação
Comissão da União Africana
Adis Abeba, Etiópia

**E-mail:** [km@africanunion.org](mailto:km@africanunion.org)
**Site:** [https://akb.au.int](https://akb.au.int/)

**Juntos, construamos o conhecimento coletivo de África para moldar o futuro do continente.**`,
    },
    disclaimer: {
      title: 'Aviso legal',
      text: `Salvo quando expressamente identificados como publicação ou registo oficial da União Africana (UA), os materiais disponíveis nesta plataforma não são propriedade da União Africana. Os pontos de vista e as opiniões neles expressos são os dos respetivos autores e não refletem necessariamente os pontos de vista ou as posições oficiais da União Africana.

Os direitos de autor e outros direitos de propriedade intelectual permanecem com os respetivos titulares, incluindo autores, editores e instituições. O acesso a estes materiais e a sua utilização estão sujeitos às leis de direitos de autor aplicáveis e aos termos e condições estabelecidos pelos respetivos titulares.

Se é titular de direitos e tem alguma preocupação quanto à inclusão, utilização ou atribuição de material nesta plataforma, [contacte-nos](mailto:km@africanunion.org).`,
    },
    faq: {
      title: `Perguntas frequentes`,
      intro: `Encontre respostas a perguntas comuns sobre a Plataforma de Partilha de Conhecimento da União Africana (AKSP), sobre como descobrir e aceder aos recursos de conhecimento e sobre como as instituições podem contribuir para o crescente ecossistema de conhecimento de África.`,
      closing: `Juntos, estamos a construir o conhecimento coletivo de África para moldar o futuro do continente.`,
      disclaimer: 'Ler o aviso legal completo',
      sections: [
        [`Sobre a plataforma`, [
          [`O que é a Plataforma de Partilha de Conhecimento da União Africana (AKSP)?`,
            `O AKSP é uma iniciativa continental de partilha de conhecimento da Comissão da União Africana que reúne investigação, análise política, publicações, relatórios de desenvolvimento e outros recursos de conhecimento relativos a África numa única plataforma digital de acesso público.

Liga as instituições produtoras de conhecimento aos decisores políticos, investigadores, profissionais do desenvolvimento e público em geral.`],
          [`Porque foi criado o AKSP?`,
            `Em África e fora dela, as instituições produzem conhecimento valioso sobre as prioridades e os desafios de desenvolvimento do continente. No entanto, estes recursos estão muitas vezes dispersos por diferentes sites e sistemas de informação.

O AKSP foi criado para colmatar esta lacuna, oferecendo uma porta de entrada unificada para o conhecimento, promovendo a colaboração institucional e apoiando a formulação de políticas baseadas em evidências, a investigação e o desenvolvimento sustentável em África.`],
          [`Quem pode utilizar o AKSP?`,
            `A plataforma está acessível a todos, incluindo:

- Responsáveis e pessoal da Comissão da União Africana
- Estados-Membros e instituições governamentais
- Comunidades Económicas Regionais
- Investigadores, académicos e estudantes
- Organizações internacionais e parceiros de desenvolvimento
- Organizações da sociedade civil
- Jornalistas e profissionais da comunicação social
- Público em geral`],
          [`A utilização do AKSP é gratuita?`,
            `Sim. Pesquisar, navegar e aceder aos recursos públicos do AKSP é gratuito. No entanto, as publicações alojadas em sites externos podem estar sujeitas às condições de acesso estabelecidas pelos respetivos editores.`],
          [`Quem gere o AKSP?`,
            `A plataforma é gerida pela Unidade de Gestão do Conhecimento da Direção de Informação e Comunicação da Comissão da União Africana, com sede em Adis Abeba, Etiópia.`],
          [`Como contribui o AKSP para a Agenda 2063?`,
            `O AKSP facilita o acesso a investigação, evidências, recomendações políticas e experiências de desenvolvimento relevantes para as aspirações, os objetivos e as prioridades da Agenda 2063.

Ao tornar o conhecimento mais acessível, a plataforma apoia a tomada de decisões informadas, a aprendizagem institucional e o intercâmbio de boas práticas com vista a alcançar uma África integrada, próspera e pacífica.`],
          [`Qual é a diferença entre o AKSP e os Arquivos da União Africana?`,
            `O AKSP centra-se sobretudo na descoberta e partilha de recursos de conhecimento produzidos por instituições que trabalham no desenvolvimento de África.

Os Arquivos da União Africana centram-se na preservação dos registos institucionais oficiais e do património documental histórico da Organização da Unidade Africana (OUA) e da União Africana (UA).

As duas plataformas complementam-se no apoio à descoberta de conhecimento, à memória institucional e ao acesso à informação.`],
        ]],
        [`Encontrar e aceder aos recursos de conhecimento`, [
          [`Que tipos de publicações posso encontrar no AKSP?`,
            `A plataforma dá acesso a uma gama diversificada de recursos de conhecimento, incluindo:

- Publicações de investigação
- Documentos de política e notas políticas
- Relatórios de desenvolvimento
- Documentos de trabalho
- Relatórios técnicos
- Livros e publicações institucionais
- Relatórios estatísticos
- Relatórios de conferências e estudos
- Estratégias e publicações analíticas`],
          [`Que áreas temáticas são abrangidas?`,
            `O AKSP abrange uma vasta gama de temas relevantes para o desenvolvimento de África, incluindo:

- Desenvolvimento económico e integração regional
- Paz, segurança e governação
- Agricultura e segurança alimentar
- Educação, ciência, tecnologia e inovação
- Saúde e desenvolvimento social
- Alterações climáticas e sustentabilidade ambiental
- Infraestruturas, energia e transformação digital
- Igualdade de género e capacitação dos jovens
- Cultura, património e saberes indígenas africanos
- Agenda 2063 e Objetivos de Desenvolvimento Sustentável`],
          [`Como pesquiso publicações?`,
            `Introduza uma palavra-chave, um título de publicação, um autor ou um tema na barra de pesquisa. Pode refinar os resultados com os filtros disponíveis, incluindo área temática, Estado-Membro, região, tipo de publicação, língua e data de publicação.

Também pode [explorar as coleções da plataforma](/community-list) ou [navegar pelas publicações por Estado-Membro](/browse/country).`],
          [`Preciso de uma conta para aceder às publicações?`,
            `Não. Os utilizadores podem pesquisar, navegar e aceder aos recursos públicos de conhecimento sem criar uma conta nem iniciar sessão.`],
          [`Posso pesquisar publicações sobre um país africano ou uma região específica?`,
            `Sim. As publicações podem ser encontradas por Estado-Membro ou região geográfica, permitindo aos utilizadores localizar recursos relevantes para determinados países, regiões ou prioridades continentais de desenvolvimento.`],
          [`Posso descarregar publicações?`,
            `Sim. Quando a instituição contribuidora autorizou o AKSP a alojar a publicação integral, os utilizadores podem descarregar o documento disponível diretamente da plataforma.

Quando o documento integral não está alojado no AKSP, os utilizadores podem seguir a ligação disponível para o editor original.`],
          [`Porque é que alguns registos não têm um ficheiro para descarregar?`,
            `Algumas instituições mantêm a publicação integral nos seus próprios sites ou repositórios. Nesses casos, o AKSP fornece informação descritiva sobre a publicação e, quando disponível, uma ligação à fonte original.

Abra o registo da publicação e siga a ligação "Fonte" ou "Texto integral (PDF)" para aceder ao documento.`],
          [`Em que línguas está disponível o AKSP?`,
            `A interface da plataforma está disponível em inglês, francês, árabe, português e espanhol. Os utilizadores podem escolher a língua no seletor de língua no topo do site.

As publicações estão geralmente disponíveis nas suas línguas originais. A disponibilidade noutras línguas depende das versões fornecidas pelas instituições contribuidoras.`],
          [`Como posso citar uma publicação encontrada no AKSP?`,
            `Os utilizadores devem citar o autor ou a instituição editora original, o título da publicação, o ano de publicação e a respetiva ligação ou identificador persistente, quando disponível.

Os registos fornecem informação descritiva que ajuda os utilizadores a preparar referências no estilo de citação que preferirem.`],
          [`O que devo fazer se não encontrar uma publicação?`,
            `Experimente outras palavras-chave, retire filtros de pesquisa desnecessários ou navegue pelas coleções relevantes.

Se a publicação continuar indisponível, pode contactar a Unidade de Gestão do Conhecimento para a recomendar ou para pedir ajuda na identificação de recursos relevantes.`],
        ]],
        [`Parcerias e contribuições institucionais`, [
          [`Quem pode tornar-se uma instituição contribuidora?`,
            `O AKSP acolhe a colaboração com instituições que produzem conhecimento relevante para África, incluindo:

- Comunidades Económicas Regionais
- Órgãos e instituições especializadas da União Africana
- Instituições governamentais
- Universidades e instituições académicas
- Centros de investigação e centros de reflexão
- Agências das Nações Unidas e organizações internacionais
- Parceiros de desenvolvimento
- Organizações da sociedade civil
- Associações profissionais`],
          [`Porque deve a nossa instituição contribuir para o AKSP?`,
            `Ao contribuir para o AKSP, as instituições passam a fazer parte de um ecossistema continental de partilha de conhecimento que promove um maior acesso ao conhecimento africano.

As instituições contribuidoras podem beneficiar de:

- Maior visibilidade continental e internacional das suas publicações.
- Maior acessibilidade da sua investigação, mais fácil de encontrar.
- Exposição junto de decisores políticos, responsáveis da UA, investigadores e profissionais do desenvolvimento.
- Divulgação mais ampla do seu conhecimento e das suas competências institucionais.
- Oportunidades de colaboração e intercâmbio de conhecimento.
- Apoio à acessibilidade a longo prazo das publicações, quando acordado.
- Contribuição para a agenda de desenvolvimento de África e para a formulação de políticas baseadas em evidências.`],
          [`As instituições têm de pagar para contribuir?`,
            `Não. As instituições não pagam nada para participar no AKSP ou contribuir com recursos de conhecimento elegíveis.

A plataforma promove a colaboração institucional e a divulgação de conhecimento em apoio ao desenvolvimento de África.`],
          [`Como pode a minha instituição tornar-se parceira contribuidora?`,
            `As instituições interessadas são convidadas a contactar a Unidade de Gestão do Conhecimento da Comissão da União Africana através de [km@africanunion.org](mailto:km@africanunion.org).

A Unidade de Gestão do Conhecimento falará com a instituição sobre as suas publicações, as modalidades de contribuição e as possíveis áreas de colaboração.`],
          [`Que informação devem fornecer as instituições contribuidoras?`,
            `As instituições devem fornecer informação descritiva sobre as suas publicações, incluindo:

- Título da publicação
- Autor ou instituição editora
- Data de publicação
- Resumo
- Língua
- Palavras-chave ou áreas temáticas relevantes, quando disponíveis
- Ligação à publicação original
- Informação sobre direitos de autor ou licenciamento, quando aplicável

As instituições contribuidoras são incentivadas a fornecer cópias digitais em texto integral quando tenham os direitos necessários para autorizar o seu alojamento e divulgação.`],
          [`As instituições podem contribuir sem transferir os seus ficheiros?`,
            `Sim. As instituições podem fornecer informação descritiva e ligações a publicações alojadas nos seus próprios sites ou repositórios digitais.

Isto permite que os seus recursos de conhecimento sejam encontrados através do AKSP, mantendo elas o controlo sobre as publicações originais.`],
          [`Os investigadores individuais podem contribuir com publicações?`,
            `Os investigadores e autores individuais podem recomendar publicações relevantes contactando a Unidade de Gestão do Conhecimento.

A inclusão está sujeita à política de coleção da plataforma, aos procedimentos de revisão de conteúdo e aos direitos de propriedade intelectual aplicáveis.`],
          [`Como são selecionadas as publicações?`,
            `As publicações são selecionadas e revistas de acordo com a política de coleção do AKSP, tendo em conta a sua relevância para as prioridades de desenvolvimento de África, a cobertura temática, a fonte, a acessibilidade e os direitos de propriedade intelectual aplicáveis.

Os recursos aceites são organizados de modo a facilitar a sua descoberta e utilização.`],
          [`Uma instituição contribuidora pode pedir atualizações às suas publicações?`,
            `Sim. As instituições contribuidoras podem contactar a Unidade de Gestão do Conhecimento para pedir correções à informação das publicações, versões atualizadas de documentos ou a substituição de ligações desatualizadas.`],
        ]],
        [`Direitos de autor, qualidade dos conteúdos e utilização responsável`, [
          [`Quem detém os direitos de autor das publicações disponíveis no AKSP?`,
            `Os direitos de autor permanecem com os respetivos autores, editores ou titulares de direitos, salvo indicação em contrário.

A inclusão de uma publicação no AKSP não transfere os seus direitos de propriedade intelectual para a Comissão da União Africana.`],
          [`Posso reproduzir ou redistribuir publicações encontradas no AKSP?`,
            `A reprodução, redistribuição e reutilização das publicações estão sujeitas às condições de direitos de autor, licenciamento e utilização estabelecidas pelos respetivos titulares.

Os utilizadores são incentivados a consultar a informação de licenciamento associada a cada publicação e a obter autorização quando necessário.`],
          [`A inclusão no AKSP constitui um aval da União Africana?`,
            `Não. A inclusão de publicações no AKSP destina-se a facilitar a partilha de conhecimento, a investigação e o diálogo informado.

Os pontos de vista, conclusões e recomendações expressos em cada publicação são os dos respetivos autores ou instituições editoras e não refletem necessariamente as posições oficiais da União Africana ou da Comissão da União Africana.`],
          [`O AKSP verifica a exatidão de todas as publicações?`,
            `As publicações passam por um processo de seleção e revisão para serem incluídas na plataforma. No entanto, os autores e as instituições editoras continuam a ser responsáveis pela exatidão, metodologia, resultados e conclusões das respetivas publicações.

Os utilizadores são incentivados a avaliar a informação de forma crítica e a consultar outras fontes quando adequado.`],
          [`Como posso comunicar um problema de direitos de autor ou informação incorreta sobre uma publicação?`,
            `Os utilizadores e titulares de direitos podem comunicar problemas de direitos de autor, descrições incorretas, ligações quebradas ou outras questões relacionadas com os conteúdos através de [km@africanunion.org](mailto:km@africanunion.org).

Indique o título da publicação, a sua ligação no AKSP e uma descrição do problema.`],
        ]],
        [`Acessibilidade, apoio técnico e contacto`, [
          [`Posso aceder ao AKSP num dispositivo móvel?`,
            `O AKSP pode ser acedido através de um navegador web em computadores de secretária, portáteis, tablets e smartphones.`],
          [`A plataforma oferece funcionalidades de acessibilidade?`,
            `O AKSP está empenhado em promover o acesso inclusivo aos recursos de conhecimento. Os utilizadores podem explorar as [definições de acessibilidade](/info/accessibility) disponíveis para apoiar a sua navegação.

A acessibilidade de cada publicação pode variar consoante o formato e a qualidade dos documentos fornecidos pelas instituições contribuidoras.`],
          [`O que devo fazer se a ligação de uma publicação não funcionar?`,
            `Comunique as ligações quebradas à Unidade de Gestão do Conhecimento, indicando o título da publicação e a ligação para o seu registo no AKSP.

Isto ajudará a equipa a rever e atualizar a informação da publicação.`],
          [`Como posso recomendar uma nova publicação ou instituição?`,
            `Os utilizadores são incentivados a recomendar publicações relevantes, instituições de investigação, centros de reflexão e outros potenciais parceiros de conhecimento.

As recomendações podem ser enviadas à Unidade de Gestão do Conhecimento através de [km@africanunion.org](mailto:km@africanunion.org).`],
          [`Como posso dar a minha opinião ou pedir ajuda?`,
            `A Unidade de Gestão do Conhecimento acolhe comentários, sugestões e perguntas que contribuam para melhorar a plataforma e alargar as suas coleções de conhecimento.

**Unidade de Gestão do Conhecimento**
Direção de Informação e Comunicação
Comissão da União Africana
Adis Abeba, Etiópia

**E-mail:** [km@africanunion.org](mailto:km@africanunion.org)
**Site:** [https://akb.au.int](https://akb.au.int/)
**Horário:** segunda a sexta-feira, 08:00-17:00 (hora de Adis Abeba)`],
        ]],
      ],
    },
  },
  es: {
    about: {
      title: `Acerca de la Plataforma de Intercambio de Conocimientos de la Unión Africana`,
      tagline: `Conectar el conocimiento. Orientar las decisiones. Impulsar el desarrollo de África.`,
      body: `## Descripción general

La Plataforma de Intercambio de Conocimientos de la Unión Africana (AKSP) es una iniciativa continental de conocimiento de la Comisión de la Unión Africana, gestionada por la Unidad de Gestión del Conocimiento de la Dirección de Información y Comunicación. Reúne investigación, análisis de políticas, publicaciones, informes de desarrollo y otros recursos de conocimiento sobre África en una única plataforma digital de acceso público.

En África y fuera de ella, numerosas instituciones generan conocimientos valiosos sobre las prioridades de desarrollo del continente, sus desafíos socioeconómicos y las oportunidades emergentes. Sin embargo, gran parte de ese conocimiento sigue disperso en sitios web, repositorios y sistemas de información institucionales, lo que dificulta encontrarlo y utilizarlo de forma eficaz.

AKSP busca salvar esta brecha trabajando en colaboración con las Comunidades Económicas Regionales, instituciones académicas y de investigación, centros de pensamiento, organizaciones internacionales, socios para el desarrollo y otras instituciones productoras de conocimiento.

Al conectar a quienes producen conocimiento con quienes lo utilizan, la plataforma busca transformar el conocimiento colectivo de África en un recurso estratégico para la toma de decisiones informadas, el aprendizaje institucional, la innovación y el desarrollo sostenible.

## Nuestra visión

Convertirse en un portal continental de referencia para el conocimiento sobre África, que dote a instituciones, responsables políticos, investigadores y ciudadanos de la información y la evidencia necesarias para impulsar un África integrada, próspera y pacífica.

## Nuestros objetivos

- Ofrecer una plataforma unificada para descubrir publicaciones y recursos de conocimiento de diversas instituciones que trabajan en el desarrollo de África.
- Apoyar a la Comisión de la Unión Africana, los Estados miembros, las Comunidades Económicas Regionales y otras partes interesadas con conocimientos fiables para orientar políticas, estrategias y programas.
- Facilitar el acceso a investigaciones, evidencia y experiencias de desarrollo pertinentes para las aspiraciones, los objetivos y las prioridades de la Agenda 2063.
- Fortalecer las alianzas entre instituciones africanas e internacionales productoras de conocimiento, fomentando el intercambio de experiencia, resultados de investigación y mejores prácticas.
- Dar mayor visibilidad a la investigación, la producción académica, las perspectivas y las experiencias de desarrollo africanas a nivel continental y mundial.
- Contribuir a la accesibilidad a largo plazo y la preservación de los recursos de conocimiento para las generaciones presentes y futuras.
- Sentar las bases para la recopilación, documentación, preservación y difusión sistemáticas de los saberes indígenas de África y del contenido generado localmente.

## Nuestras colecciones de conocimiento

La plataforma reúne una gama diversa de recursos de conocimiento que abarcan las prioridades de desarrollo de África, entre ellos:

- Desarrollo económico, comercio e integración regional
- Paz, seguridad y gobernanza
- Educación, ciencia, tecnología e innovación
- Agricultura, seguridad alimentaria y desarrollo rural
- Cambio climático y sostenibilidad ambiental
- Salud y desarrollo social
- Infraestructura, energía y transformación digital
- Igualdad de género y empoderamiento de la juventud
- Historia, cultura y saberes indígenas africanos
- Agenda 2063 y Objetivos de Desarrollo Sostenible

Los recursos de conocimiento se seleccionan conforme a la política de colección de la plataforma y pasan por un proceso de revisión que garantiza su pertinencia. Las publicaciones se organizan de forma sistemática por área temática, Estado miembro, región geográfica y prioridades de la Agenda 2063 para facilitar su descubrimiento y uso.

De conformidad con los derechos de propiedad intelectual y los acuerdos con las instituciones contribuyentes, las publicaciones se alojan directamente en la plataforma o se ofrecen mediante enlaces a sus fuentes originales.

AKSP complementa la labor de los Archivos de la Unión Africana, responsables de preservar los registros institucionales oficiales y el patrimonio documental histórico de la OUA y la UA.

## Alianzas y colaboración institucional

El éxito de AKSP se basa en la colaboración. La Comisión de la Unión Africana acoge con satisfacción las alianzas con instituciones que producen, gestionan y difunden conocimientos pertinentes para África.

Entre ellas figuran:

- Órganos e instituciones especializadas de la Unión Africana
- Comunidades Económicas Regionales
- Estados miembros e instituciones nacionales de investigación
- Universidades e instituciones académicas
- Centros de pensamiento y organizaciones de investigación de políticas
- Organismos de las Naciones Unidas y organizaciones internacionales
- Socios para el desarrollo
- Sociedad civil y asociaciones profesionales

A través de estas alianzas, AKSP busca establecer un ecosistema continental sostenible de intercambio de conocimientos que aumente la visibilidad, la accesibilidad y el impacto del conocimiento producido por las instituciones participantes.

**Invitamos a las instituciones productoras de conocimiento a sumarse a esta iniciativa y a aportar sus publicaciones, investigaciones y experiencia para construir los recursos colectivos de conocimiento de África.**

## ¿Quién puede beneficiarse?

AKSP es una plataforma de acceso abierto concebida para servir a:

- Funcionarios y personal de la Comisión de la Unión Africana
- Responsables políticos y funcionarios públicos de los Estados miembros
- Comunidades Económicas Regionales
- Investigadores, académicos y estudiantes
- Profesionales del desarrollo y socios internacionales
- Periodistas y profesionales de los medios de comunicación
- Organizaciones de la sociedad civil
- Miembros del público interesados en el desarrollo de África

## Descubrir y explorar el conocimiento

Los usuarios pueden buscar publicaciones por palabras clave y acotar los resultados por área temática, Estado miembro, región, tipo de publicación, idioma y fecha de publicación.

## Nuestra trayectoria

La plataforma fue creada en 2017 por la Unidad de Gestión del Conocimiento de la Comisión de la Unión Africana con el nombre de African Knowledge Base (AKB).

Su evolución hacia la Plataforma de Intercambio de Conocimientos de la Unión Africana refleja una ambición institucional más amplia: ir más allá de un repositorio digital convencional y avanzar hacia un ecosistema continental de conocimiento colaborativo, multilingüe e interconectado.

La modernización en curso de la plataforma tiene por objeto mejorar el descubrimiento del conocimiento y la accesibilidad, ampliar las alianzas institucionales y reforzar su alineación con la Agenda 2063 y las prioridades de desarrollo del continente africano.`,
      contact: `## Contacto y oportunidades de alianza

Se invita a las instituciones interesadas en aportar publicaciones, establecer alianzas o conocer mejor la plataforma a ponerse en contacto con nosotros.

**Unidad de Gestión del Conocimiento**
Dirección de Información y Comunicación
Comisión de la Unión Africana
Adís Abeba, Etiopía

**Correo electrónico:** [km@africanunion.org](mailto:km@africanunion.org)
**Sitio web:** [https://akb.au.int](https://akb.au.int/)

**Juntos, construyamos el conocimiento colectivo de África para dar forma al futuro del continente.**`,
    },
    disclaimer: {
      title: 'Aviso legal',
      text: `Salvo que se identifiquen expresamente como publicación o registro oficial de la Unión Africana (UA), los materiales disponibles en esta plataforma no son propiedad de la Unión Africana. Los puntos de vista y las opiniones expresados en ellos son los de sus respectivos autores y no reflejan necesariamente los puntos de vista ni las posiciones oficiales de la Unión Africana.

Los derechos de autor y otros derechos de propiedad intelectual siguen perteneciendo a sus respectivos titulares, incluidos autores, editores e instituciones. El acceso a estos materiales y su uso están sujetos a las leyes de derechos de autor aplicables y a los términos y condiciones establecidos por los respectivos titulares.

Si usted es titular de derechos y tiene alguna inquietud sobre la inclusión, el uso o la atribución de material en esta plataforma, [póngase en contacto con nosotros](mailto:km@africanunion.org).`,
    },
    faq: {
      title: `Preguntas frecuentes`,
      intro: `Encuentre respuestas a preguntas habituales sobre la Plataforma de Intercambio de Conocimientos de la Unión Africana (AKSP), sobre cómo descubrir y consultar los recursos de conocimiento y sobre cómo las instituciones pueden contribuir al creciente ecosistema de conocimiento de África.`,
      closing: `Juntos, estamos construyendo el conocimiento colectivo de África para dar forma al futuro del continente.`,
      disclaimer: 'Leer el aviso legal completo',
      sections: [
        [`Acerca de la plataforma`, [
          [`¿Qué es la Plataforma de Intercambio de Conocimientos de la Unión Africana (AKSP)?`,
            `AKSP es una iniciativa continental de intercambio de conocimientos de la Comisión de la Unión Africana que reúne investigación, análisis de políticas, publicaciones, informes de desarrollo y otros recursos de conocimiento relativos a África en una única plataforma digital de acceso público.

Conecta a las instituciones productoras de conocimiento con los responsables políticos, los investigadores, los profesionales del desarrollo y el público en general.`],
          [`¿Por qué se creó AKSP?`,
            `En África y fuera de ella, las instituciones producen conocimientos valiosos sobre las prioridades y los desafíos de desarrollo del continente. Sin embargo, estos recursos suelen estar dispersos en distintos sitios web y sistemas de información.

AKSP se creó para salvar esta brecha ofreciendo una puerta de acceso unificada al conocimiento, promoviendo la colaboración institucional y apoyando la formulación de políticas basadas en evidencia, la investigación y el desarrollo sostenible en África.`],
          [`¿Quién puede utilizar AKSP?`,
            `La plataforma está abierta a todos, incluidos:

- Funcionarios y personal de la Comisión de la Unión Africana
- Estados miembros e instituciones gubernamentales
- Comunidades Económicas Regionales
- Investigadores, académicos y estudiantes
- Organizaciones internacionales y socios para el desarrollo
- Organizaciones de la sociedad civil
- Periodistas y profesionales de los medios de comunicación
- Público en general`],
          [`¿Es gratuito el uso de AKSP?`,
            `Sí. Buscar, explorar y consultar los recursos públicos de AKSP es gratuito. Sin embargo, las publicaciones alojadas en sitios web externos pueden estar sujetas a las condiciones de acceso establecidas por sus respectivos editores.`],
          [`¿Quién gestiona AKSP?`,
            `La plataforma está gestionada por la Unidad de Gestión del Conocimiento de la Dirección de Información y Comunicación de la Comisión de la Unión Africana, con sede en Adís Abeba, Etiopía.`],
          [`¿Cómo contribuye AKSP a la Agenda 2063?`,
            `AKSP facilita el acceso a investigaciones, evidencia, recomendaciones de políticas y experiencias de desarrollo pertinentes para las aspiraciones, los objetivos y las prioridades de la Agenda 2063.

Al hacer más accesible el conocimiento, la plataforma favorece la toma de decisiones informadas, el aprendizaje institucional y el intercambio de mejores prácticas con miras a lograr un África integrada, próspera y pacífica.`],
          [`¿Qué diferencia hay entre AKSP y los Archivos de la Unión Africana?`,
            `AKSP se centra principalmente en descubrir y compartir recursos de conocimiento producidos por instituciones que trabajan en el desarrollo de África.

Los Archivos de la Unión Africana se centran en preservar los registros institucionales oficiales y el patrimonio documental histórico de la Organización de la Unidad Africana (OUA) y la Unión Africana (UA).

Las dos plataformas se complementan para favorecer el descubrimiento del conocimiento, la memoria institucional y el acceso a la información.`],
        ]],
        [`Encontrar y consultar recursos de conocimiento`, [
          [`¿Qué tipos de publicaciones puedo encontrar en AKSP?`,
            `La plataforma da acceso a una gama diversa de recursos de conocimiento, entre ellos:

- Publicaciones de investigación
- Documentos de política y notas de política
- Informes de desarrollo
- Documentos de trabajo
- Informes técnicos
- Libros y publicaciones institucionales
- Informes estadísticos
- Informes de conferencias y estudios
- Estrategias y publicaciones analíticas`],
          [`¿Qué áreas temáticas se abarcan?`,
            `AKSP abarca una amplia gama de temas pertinentes para el desarrollo de África, entre ellos:

- Desarrollo económico e integración regional
- Paz, seguridad y gobernanza
- Agricultura y seguridad alimentaria
- Educación, ciencia, tecnología e innovación
- Salud y desarrollo social
- Cambio climático y sostenibilidad ambiental
- Infraestructura, energía y transformación digital
- Igualdad de género y empoderamiento de la juventud
- Cultura, patrimonio y saberes indígenas africanos
- Agenda 2063 y Objetivos de Desarrollo Sostenible`],
          [`¿Cómo busco publicaciones?`,
            `Escriba una palabra clave, el título de una publicación, un autor o un tema en la barra de búsqueda. Puede acotar los resultados con los filtros disponibles, como área temática, Estado miembro, región, tipo de publicación, idioma y fecha de publicación.

También puede [explorar las colecciones de la plataforma](/community-list) o [consultar las publicaciones por Estado miembro](/browse/country).`],
          [`¿Necesito una cuenta para acceder a las publicaciones?`,
            `No. Los usuarios pueden buscar, explorar y consultar los recursos públicos de conocimiento sin crear una cuenta ni iniciar sesión.`],
          [`¿Puedo buscar publicaciones sobre un país africano o una región en particular?`,
            `Sí. Las publicaciones pueden encontrarse por Estado miembro o región geográfica, lo que permite a los usuarios localizar recursos pertinentes para determinados países, regiones o prioridades continentales de desarrollo.`],
          [`¿Puedo descargar publicaciones?`,
            `Sí. Cuando la institución contribuyente ha autorizado a AKSP a alojar la publicación completa, los usuarios pueden descargar el documento disponible directamente desde la plataforma.

Cuando el documento completo no está alojado en AKSP, los usuarios pueden seguir el enlace disponible al editor original.`],
          [`¿Por qué algunos registros no contienen un archivo descargable?`,
            `Algunas instituciones conservan la publicación completa en sus propios sitios web o repositorios. En esos casos, AKSP ofrece información descriptiva sobre la publicación y, cuando está disponible, un enlace a la fuente original.

Abra el registro de la publicación y siga el enlace "Fuente" o "Texto completo (PDF)" para acceder al documento.`],
          [`¿En qué idiomas está disponible AKSP?`,
            `La interfaz de la plataforma está disponible en inglés, francés, árabe, portugués y español. Los usuarios pueden elegir su idioma con el selector situado en la parte superior del sitio web.

Las publicaciones suelen estar disponibles en su idioma original. Su disponibilidad en otros idiomas depende de las versiones que faciliten las instituciones contribuyentes.`],
          [`¿Cómo puedo citar una publicación encontrada en AKSP?`,
            `Los usuarios deben citar al autor o la institución editora original, el título de la publicación, el año de publicación y el enlace correspondiente o identificador persistente, cuando esté disponible.

Los registros ofrecen información descriptiva que ayuda a los usuarios a preparar referencias en el estilo de cita que prefieran.`],
          [`¿Qué debo hacer si no encuentro una publicación concreta?`,
            `Pruebe con otras palabras clave, quite los filtros de búsqueda innecesarios o explore las colecciones pertinentes.

Si la publicación sigue sin aparecer, puede ponerse en contacto con la Unidad de Gestión del Conocimiento para recomendarla o para solicitar ayuda en la búsqueda de recursos pertinentes.`],
        ]],
        [`Alianzas y contribuciones institucionales`, [
          [`¿Quién puede ser una institución contribuyente?`,
            `AKSP acoge con satisfacción la colaboración con instituciones que producen conocimientos pertinentes para África, entre ellas:

- Comunidades Económicas Regionales
- Órganos e instituciones especializadas de la Unión Africana
- Instituciones gubernamentales
- Universidades e instituciones académicas
- Centros de investigación y centros de pensamiento
- Organismos de las Naciones Unidas y organizaciones internacionales
- Socios para el desarrollo
- Organizaciones de la sociedad civil
- Asociaciones profesionales`],
          [`¿Por qué debería contribuir nuestra institución a AKSP?`,
            `Al contribuir a AKSP, las instituciones pasan a formar parte de un ecosistema continental de intercambio de conocimientos que promueve un mayor acceso al conocimiento africano.

Las instituciones contribuyentes pueden beneficiarse de:

- Mayor visibilidad continental e internacional de sus publicaciones.
- Mayor accesibilidad de sus investigaciones, más fáciles de encontrar.
- Exposición ante responsables políticos, funcionarios de la UA, investigadores y profesionales del desarrollo.
- Difusión más amplia de sus conocimientos y su experiencia institucionales.
- Oportunidades de colaboración e intercambio de conocimientos.
- Apoyo a la accesibilidad a largo plazo de las publicaciones, cuando así se acuerde.
- Contribución a la agenda de desarrollo de África y a la formulación de políticas basadas en evidencia.`],
          [`¿Tienen que pagar las instituciones por contribuir?`,
            `No. Las instituciones no pagan nada por participar en AKSP ni por aportar recursos de conocimiento admisibles.

La plataforma promueve la colaboración institucional y la difusión del conocimiento en apoyo del desarrollo de África.`],
          [`¿Cómo puede mi institución convertirse en socio contribuyente?`,
            `Se invita a las instituciones interesadas a ponerse en contacto con la Unidad de Gestión del Conocimiento de la Comisión de la Unión Africana en [km@africanunion.org](mailto:km@africanunion.org).

La Unidad de Gestión del Conocimiento hablará con la institución sobre sus publicaciones, las modalidades de contribución y las posibles áreas de colaboración.`],
          [`¿Qué información deben facilitar las instituciones contribuyentes?`,
            `Las instituciones deben facilitar información descriptiva sobre sus publicaciones, que incluya:

- Título de la publicación
- Autor o institución editora
- Fecha de publicación
- Resumen
- Idioma
- Palabras clave o áreas temáticas pertinentes, cuando estén disponibles
- Enlace a la publicación original
- Información sobre derechos de autor o licencias, cuando proceda

Se anima a las instituciones contribuyentes a facilitar copias digitales de texto completo cuando dispongan de los derechos necesarios para autorizar su alojamiento y difusión.`],
          [`¿Pueden contribuir las instituciones sin transferir sus archivos?`,
            `Sí. Las instituciones pueden facilitar información descriptiva y enlaces a publicaciones alojadas en sus propios sitios web o repositorios digitales.

Así, sus recursos de conocimiento pueden encontrarse a través de AKSP y ellas conservan el control sobre sus publicaciones originales.`],
          [`¿Pueden los investigadores individuales aportar publicaciones?`,
            `Los investigadores y autores individuales pueden recomendar publicaciones pertinentes poniéndose en contacto con la Unidad de Gestión del Conocimiento.

La inclusión está sujeta a la política de colección de la plataforma, a los procedimientos de revisión de contenidos y a los derechos de propiedad intelectual aplicables.`],
          [`¿Cómo se seleccionan las publicaciones?`,
            `Las publicaciones se seleccionan y revisan conforme a la política de colección de AKSP, teniendo en cuenta su pertinencia para las prioridades de desarrollo de África, su cobertura temática, su fuente, su accesibilidad y los derechos de propiedad intelectual aplicables.

Los recursos aceptados se organizan de modo que resulte fácil encontrarlos y utilizarlos.`],
          [`¿Puede una institución contribuyente solicitar actualizaciones de sus publicaciones?`,
            `Sí. Las instituciones contribuyentes pueden ponerse en contacto con la Unidad de Gestión del Conocimiento para solicitar correcciones en la información de las publicaciones, versiones actualizadas de los documentos o la sustitución de enlaces obsoletos.`],
        ]],
        [`Derechos de autor, calidad del contenido y uso responsable`, [
          [`¿A quién pertenecen los derechos de autor de las publicaciones disponibles en AKSP?`,
            `Los derechos de autor siguen perteneciendo a los respectivos autores, editores o titulares de derechos, salvo que se indique lo contrario.

La inclusión de una publicación en AKSP no transfiere sus derechos de propiedad intelectual a la Comisión de la Unión Africana.`],
          [`¿Puedo reproducir o redistribuir publicaciones encontradas en AKSP?`,
            `La reproducción, redistribución y reutilización de las publicaciones están sujetas a las condiciones de derechos de autor, licencia y uso establecidas por sus respectivos titulares.

Se anima a los usuarios a consultar la información de licencia asociada a cada publicación y a obtener permiso cuando sea necesario.`],
          [`¿Supone la inclusión en AKSP un respaldo de la Unión Africana?`,
            `No. La inclusión de publicaciones en AKSP tiene por objeto facilitar el intercambio de conocimientos, la investigación y el diálogo informado.

Los puntos de vista, conclusiones y recomendaciones expresados en cada publicación son los de sus respectivos autores o instituciones editoras y no reflejan necesariamente las posiciones oficiales de la Unión Africana ni de la Comisión de la Unión Africana.`],
          [`¿Verifica AKSP la exactitud de cada publicación?`,
            `Las publicaciones pasan por un proceso de selección y revisión para su inclusión en la plataforma. Sin embargo, los autores y las instituciones editoras siguen siendo responsables de la exactitud, la metodología, los resultados y las conclusiones de sus respectivas publicaciones.

Se anima a los usuarios a evaluar la información de forma crítica y a consultar otras fuentes cuando proceda.`],
          [`¿Cómo puedo comunicar un problema de derechos de autor o información incorrecta sobre una publicación?`,
            `Los usuarios y titulares de derechos pueden comunicar problemas de derechos de autor, descripciones inexactas, enlaces rotos u otras cuestiones relacionadas con el contenido escribiendo a [km@africanunion.org](mailto:km@africanunion.org).

Incluya el título de la publicación, su enlace en AKSP y una descripción del problema.`],
        ]],
        [`Accesibilidad, asistencia técnica y contacto`, [
          [`¿Puedo acceder a AKSP desde un dispositivo móvil?`,
            `Se puede acceder a AKSP con un navegador web en ordenadores de escritorio, portátiles, tabletas y teléfonos inteligentes.`],
          [`¿Ofrece la plataforma funciones de accesibilidad?`,
            `AKSP está comprometida con la promoción de un acceso inclusivo a los recursos de conocimiento. Los usuarios pueden explorar los [ajustes de accesibilidad](/info/accessibility) disponibles para facilitar su navegación.

La accesibilidad de cada publicación puede variar según el formato y la calidad de los documentos facilitados por las instituciones contribuyentes.`],
          [`¿Qué debo hacer si no funciona el enlace de una publicación?`,
            `Comunique los enlaces rotos a la Unidad de Gestión del Conocimiento, indicando el título de la publicación y el enlace a su registro en AKSP.

Esto ayudará al equipo a revisar y actualizar la información correspondiente.`],
          [`¿Cómo puedo recomendar una nueva publicación o institución?`,
            `Se anima a los usuarios a recomendar publicaciones pertinentes, instituciones de investigación, centros de pensamiento y otros posibles socios de conocimiento.

Las recomendaciones pueden enviarse a la Unidad de Gestión del Conocimiento en [km@africanunion.org](mailto:km@africanunion.org).`],
          [`¿Cómo puedo enviar comentarios o solicitar ayuda?`,
            `La Unidad de Gestión del Conocimiento agradece los comentarios, sugerencias y consultas que contribuyan a mejorar la plataforma y a ampliar sus colecciones de conocimiento.

**Unidad de Gestión del Conocimiento**
Dirección de Información y Comunicación
Comisión de la Unión Africana
Adís Abeba, Etiopía

**Correo electrónico:** [km@africanunion.org](mailto:km@africanunion.org)
**Sitio web:** [https://akb.au.int](https://akb.au.int/)
**Horario:** de lunes a viernes, 08:00-17:00 (hora de Adís Abeba)`],
        ]],
      ],
    },
  },
  ar: {
    about: {
      title: `حول منصة تبادل المعارف للاتحاد الأفريقي`,
      tagline: `ربط المعارف. إثراء القرارات. النهوض بتنمية أفريقيا.`,
      body: `## نظرة عامة

منصة تبادل المعارف للاتحاد الأفريقي (AKSP) مبادرة معرفية قارية لمفوضية الاتحاد الأفريقي، تديرها وحدة إدارة المعرفة في مديرية المعلومات والاتصال. وتجمع المنصة البحوث وتحليلات السياسات والمنشورات وتقارير التنمية وغيرها من الموارد المعرفية المتعلقة بأفريقيا في منصة رقمية واحدة متاحة للجمهور.

تنتج مؤسسات عديدة في أفريقيا وخارجها معارف قيّمة تتناول أولويات التنمية في القارة وتحدياتها الاجتماعية والاقتصادية والفرص الناشئة فيها. غير أن جزءًا كبيرًا من هذه المعارف لا يزال موزعًا بين المواقع الإلكترونية والمستودعات ونظم المعلومات المؤسسية، مما يصعّب العثور عليها والاستفادة منها بفعالية.

وتسعى منصة AKSP إلى سد هذه الفجوة بالتعاون مع الجماعات الاقتصادية الإقليمية والمؤسسات الأكاديمية والبحثية ومراكز الفكر والمنظمات الدولية وشركاء التنمية وغيرها من المؤسسات المنتجة للمعرفة.

ومن خلال الربط بين منتجي المعرفة ومستخدميها، تسعى المنصة إلى تحويل المعارف الجماعية لأفريقيا إلى مورد استراتيجي لاتخاذ القرارات المستنيرة والتعلم المؤسسي والابتكار والتنمية المستدامة.

## رؤيتنا

أن تصبح المنصة بوابة قارية رائدة إلى المعارف المتعلقة بأفريقيا، تمكّن المؤسسات وصانعي السياسات والباحثين والمواطنين من المعلومات والأدلة اللازمة للمضي قدمًا نحو أفريقيا متكاملة ومزدهرة وسلمية.

## أهدافنا

- توفير منصة موحدة لاكتشاف المنشورات والموارد المعرفية الصادرة عن مؤسسات متنوعة تعمل من أجل تنمية أفريقيا.
- دعم مفوضية الاتحاد الأفريقي والدول الأعضاء والجماعات الاقتصادية الإقليمية وسائر أصحاب المصلحة بمعارف موثوقة تسترشد بها السياسات والاستراتيجيات والبرامج.
- تيسير الوصول إلى البحوث والأدلة والتجارب التنموية ذات الصلة بتطلعات أجندة 2063 وأهدافها وأولوياتها.
- تعزيز الشراكات بين المؤسسات الأفريقية والدولية المنتجة للمعرفة، وتشجيع تبادل الخبرات ونتائج البحوث وأفضل الممارسات.
- إبراز البحوث والدراسات ووجهات النظر والتجارب التنموية الأفريقية على نحو أكبر على الصعيدين القاري والعالمي.
- الإسهام في إتاحة الموارد المعرفية وحفظها على المدى الطويل للأجيال الحاضرة والمقبلة.
- إرساء أساس لجمع المعارف الأصلية الأفريقية والمحتوى المنتج محليًا وتوثيقها وحفظها ونشرها بصورة منهجية.

## مجموعاتنا المعرفية

تجمع المنصة طائفة متنوعة من الموارد المعرفية التي تغطي أولويات التنمية في أفريقيا، ومنها:

- التنمية الاقتصادية والتجارة والتكامل الإقليمي
- السلم والأمن والحوكمة
- التعليم والعلوم والتكنولوجيا والابتكار
- الزراعة والأمن الغذائي والتنمية الريفية
- تغير المناخ والاستدامة البيئية
- الصحة والتنمية الاجتماعية
- البنية التحتية والطاقة والتحول الرقمي
- المساواة بين الجنسين وتمكين الشباب
- التاريخ والثقافة والمعارف الأصلية الأفريقية
- أجندة 2063 وأهداف التنمية المستدامة

تُختار الموارد المعرفية وفقًا لسياسة المجموعات الخاصة بالمنصة، وتخضع لعملية مراجعة لضمان صلتها بالموضوع. وتُنظَّم المنشورات بصورة منهجية حسب المجال الموضوعي والدولة العضو والمنطقة الجغرافية وأولويات أجندة 2063 لتيسير العثور عليها واستخدامها.

ووفقًا لحقوق الملكية الفكرية والاتفاقات المبرمة مع المؤسسات المساهمة، تُستضاف المنشورات مباشرة على المنصة أو تُتاح عبر روابط إلى مصادرها الأصلية.

وتكمّل منصة AKSP عمل أرشيفات الاتحاد الأفريقي، المسؤولة عن حفظ السجلات المؤسسية الرسمية والتراث الوثائقي التاريخي لمنظمة الوحدة الأفريقية والاتحاد الأفريقي.

## الشراكات والتعاون المؤسسي

يقوم نجاح منصة AKSP على التعاون. وترحب مفوضية الاتحاد الأفريقي بالشراكات مع المؤسسات التي تنتج المعارف ذات الصلة بأفريقيا وتديرها وتنشرها.

ومن هذه المؤسسات:

- أجهزة الاتحاد الأفريقي ومؤسساته المتخصصة
- الجماعات الاقتصادية الإقليمية
- الدول الأعضاء ومؤسسات البحث الوطنية
- الجامعات والمؤسسات الأكاديمية
- مراكز الفكر ومنظمات بحوث السياسات
- وكالات الأمم المتحدة والمنظمات الدولية
- شركاء التنمية
- المجتمع المدني والجمعيات المهنية

ومن خلال هذه الشراكات، تسعى منصة AKSP إلى إقامة منظومة قارية مستدامة لتبادل المعارف تعزز ظهور المعارف التي تنتجها المؤسسات المشاركة وإتاحتها وأثرها.

**ندعو المؤسسات المنتجة للمعرفة إلى الانضمام إلى هذه المبادرة والمساهمة بمنشوراتها وبحوثها وخبراتها في بناء الموارد المعرفية الجماعية لأفريقيا.**

## من يمكنه الاستفادة؟

منصة AKSP مفتوحة الوصول، وقد صُممت لخدمة:

- مسؤولي مفوضية الاتحاد الأفريقي وموظفيها
- صانعي السياسات والمسؤولين الحكوميين في الدول الأعضاء
- الجماعات الاقتصادية الإقليمية
- الباحثين والأكاديميين والطلاب
- العاملين في مجال التنمية والشركاء الدوليين
- الصحفيين والإعلاميين
- منظمات المجتمع المدني
- أفراد الجمهور المهتمين بتنمية أفريقيا

## اكتشاف المعارف واستكشافها

يمكن للمستخدمين البحث عن المنشورات بالكلمات المفتاحية وتضييق النتائج حسب المجال الموضوعي والدولة العضو والمنطقة ونوع المنشور واللغة وتاريخ النشر.

## مسيرتنا

أنشأت وحدة إدارة المعرفة في مفوضية الاتحاد الأفريقي المنصة عام 2017 باسم قاعدة المعرفة الأفريقية (AKB).

ويعكس تطورها إلى منصة تبادل المعارف للاتحاد الأفريقي طموحًا مؤسسيًا أوسع يتجاوز المستودع الرقمي التقليدي نحو منظومة معرفية قارية تعاونية ومتعددة اللغات ومترابطة.

ويهدف التحديث الجاري للمنصة إلى تعزيز اكتشاف المعارف وتحسين إمكانية الوصول وتوسيع الشراكات المؤسسية وزيادة مواءمتها مع أجندة 2063 وأولويات التنمية في القارة الأفريقية.`,
      contact: `## الاتصال وفرص الشراكة

ندعو المؤسسات المهتمة بالمساهمة بمنشوراتها أو إقامة شراكات أو معرفة المزيد عن المنصة إلى الاتصال بنا.

**وحدة إدارة المعرفة**
مديرية المعلومات والاتصال
مفوضية الاتحاد الأفريقي
أديس أبابا، إثيوبيا

**البريد الإلكتروني:** [km@africanunion.org](mailto:km@africanunion.org)
**الموقع الإلكتروني:** [https://akb.au.int](https://akb.au.int/)

**معًا، لنبنِ المعارف الجماعية لأفريقيا من أجل صياغة مستقبل القارة.**`,
    },
    disclaimer: {
      title: 'إخلاء المسؤولية',
      text: `ما لم يُحدَّد صراحةً أنها منشور أو سجل رسمي للاتحاد الأفريقي، فإن المواد المتاحة على هذه المنصة ليست ملكًا للاتحاد الأفريقي. والآراء ووجهات النظر الواردة فيها هي آراء مؤلفيها ولا تعكس بالضرورة الآراء أو المواقف الرسمية للاتحاد الأفريقي.

تظل حقوق التأليف والنشر وغيرها من حقوق الملكية الفكرية ملكًا لأصحابها، بمن فيهم المؤلفون والناشرون والمؤسسات. ويخضع الوصول إلى هذه المواد واستخدامها لقوانين حقوق التأليف والنشر المعمول بها وللشروط والأحكام التي يضعها أصحاب الحقوق.

إذا كنت من أصحاب الحقوق ولديك أي مخاوف بشأن إدراج مادة على هذه المنصة أو استخدامها أو نسبتها، يُرجى [الاتصال بنا](mailto:km@africanunion.org).`,
    },
    faq: {
      title: `الأسئلة الشائعة`,
      intro: `اعثر على إجابات للأسئلة الشائعة حول منصة تبادل المعارف للاتحاد الأفريقي (AKSP)، وكيفية اكتشاف الموارد المعرفية والوصول إليها، وكيف يمكن للمؤسسات المساهمة في المنظومة المعرفية المتنامية لأفريقيا.`,
      closing: `معًا، نبني المعارف الجماعية لأفريقيا من أجل صياغة مستقبل القارة.`,
      disclaimer: 'قراءة إخلاء المسؤولية كاملًا',
      sections: [
        [`حول المنصة`, [
          [`ما هي منصة تبادل المعارف للاتحاد الأفريقي (AKSP)؟`,
            `منصة AKSP مبادرة قارية لتبادل المعارف تابعة لمفوضية الاتحاد الأفريقي، تجمع البحوث وتحليلات السياسات والمنشورات وتقارير التنمية وغيرها من الموارد المعرفية المتعلقة بأفريقيا في منصة رقمية واحدة متاحة للجمهور.

وهي تربط المؤسسات المنتجة للمعرفة بصانعي السياسات والباحثين والعاملين في مجال التنمية والجمهور عامةً.`],
          [`لماذا أُنشئت منصة AKSP؟`,
            `تنتج المؤسسات في أفريقيا وخارجها معارف قيّمة تتناول أولويات التنمية في القارة وتحدياتها. غير أن هذه الموارد كثيرًا ما تكون موزعة بين مواقع إلكترونية ونظم معلومات مختلفة.

وقد أُنشئت منصة AKSP لسد هذه الفجوة بتوفير بوابة موحدة إلى المعرفة، وتعزيز التعاون المؤسسي، ودعم وضع السياسات القائمة على الأدلة والبحث والتنمية المستدامة في أفريقيا.`],
          [`من يمكنه استخدام منصة AKSP؟`,
            `المنصة متاحة للجميع، ومنهم:

- مسؤولو مفوضية الاتحاد الأفريقي وموظفوها
- الدول الأعضاء والمؤسسات الحكومية
- الجماعات الاقتصادية الإقليمية
- الباحثون والأكاديميون والطلاب
- المنظمات الدولية وشركاء التنمية
- منظمات المجتمع المدني
- الصحفيون والإعلاميون
- عامة الجمهور`],
          [`هل استخدام منصة AKSP مجاني؟`,
            `نعم. البحث في موارد AKSP المتاحة للجمهور وتصفحها والوصول إليها مجاني. غير أن المنشورات المستضافة على مواقع خارجية قد تخضع لشروط الوصول التي يضعها ناشروها.`],
          [`من يدير منصة AKSP؟`,
            `تدير المنصة وحدة إدارة المعرفة في مديرية المعلومات والاتصال بمفوضية الاتحاد الأفريقي، ومقرها أديس أبابا، إثيوبيا.`],
          [`كيف تسهم منصة AKSP في أجندة 2063؟`,
            `تيسّر منصة AKSP الوصول إلى البحوث والأدلة والتوصيات المتعلقة بالسياسات والتجارب التنموية ذات الصلة بتطلعات أجندة 2063 وأهدافها وأولوياتها.

ومن خلال تيسير الوصول إلى المعرفة، تدعم المنصة اتخاذ القرارات المستنيرة والتعلم المؤسسي وتبادل أفضل الممارسات من أجل تحقيق أفريقيا متكاملة ومزدهرة وسلمية.`],
          [`ما الفرق بين منصة AKSP وأرشيفات الاتحاد الأفريقي؟`,
            `تركز منصة AKSP أساسًا على اكتشاف وتبادل الموارد المعرفية التي تنتجها المؤسسات العاملة من أجل تنمية أفريقيا.

أما أرشيفات الاتحاد الأفريقي فتركز على حفظ السجلات المؤسسية الرسمية والتراث الوثائقي التاريخي لمنظمة الوحدة الأفريقية والاتحاد الأفريقي.

وتكمّل المنصتان إحداهما الأخرى في دعم اكتشاف المعارف والذاكرة المؤسسية والوصول إلى المعلومات.`],
        ]],
        [`العثور على الموارد المعرفية والوصول إليها`, [
          [`ما أنواع المنشورات التي يمكنني العثور عليها في AKSP؟`,
            `تتيح المنصة الوصول إلى طائفة متنوعة من الموارد المعرفية، ومنها:

- المنشورات البحثية
- أوراق السياسات وموجزات السياسات
- تقارير التنمية
- أوراق العمل
- التقارير الفنية
- الكتب والمنشورات المؤسسية
- التقارير الإحصائية
- تقارير المؤتمرات والدراسات
- الاستراتيجيات والمنشورات التحليلية`],
          [`ما المجالات الموضوعية التي تغطيها المنصة؟`,
            `تغطي منصة AKSP مجموعة واسعة من الموضوعات ذات الصلة بتنمية أفريقيا، ومنها:

- التنمية الاقتصادية والتكامل الإقليمي
- السلم والأمن والحوكمة
- الزراعة والأمن الغذائي
- التعليم والعلوم والتكنولوجيا والابتكار
- الصحة والتنمية الاجتماعية
- تغير المناخ والاستدامة البيئية
- البنية التحتية والطاقة والتحول الرقمي
- المساواة بين الجنسين وتمكين الشباب
- الثقافة والتراث والمعارف الأصلية الأفريقية
- أجندة 2063 وأهداف التنمية المستدامة`],
          [`كيف أبحث عن المنشورات؟`,
            `أدخل كلمة مفتاحية أو عنوان منشور أو اسم مؤلف أو موضوعًا في شريط البحث. ويمكنك تضييق النتائج باستخدام عوامل التصفية المتاحة، ومنها المجال الموضوعي والدولة العضو والمنطقة ونوع المنشور واللغة وتاريخ النشر.

ويمكنك أيضًا [استكشاف مجموعات المنصة](/community-list) أو [تصفح المنشورات حسب الدولة العضو](/browse/country).`],
          [`هل أحتاج إلى حساب للوصول إلى المنشورات؟`,
            `لا. يمكن للمستخدمين البحث في الموارد المعرفية المتاحة للجمهور وتصفحها والوصول إليها دون إنشاء حساب أو تسجيل الدخول.`],
          [`هل يمكنني البحث عن منشورات تخص بلدًا أفريقيًا أو منطقة بعينها؟`,
            `نعم. يمكن العثور على المنشورات حسب الدولة العضو أو المنطقة الجغرافية، مما يتيح للمستخدمين الوصول إلى الموارد المعرفية المتعلقة ببلدان أو مناطق معينة أو بأولويات التنمية القارية.`],
          [`هل يمكنني تنزيل المنشورات؟`,
            `نعم. عندما تأذن المؤسسة المساهمة لمنصة AKSP باستضافة المنشور كاملًا، يمكن للمستخدمين تنزيل الوثيقة المتاحة مباشرة من المنصة.

وعندما لا تكون الوثيقة الكاملة مستضافة على AKSP، يمكن للمستخدمين اتباع الرابط المتاح إلى الناشر الأصلي.`],
          [`لماذا لا تحتوي بعض السجلات على ملف قابل للتنزيل؟`,
            `تحتفظ بعض المؤسسات بالمنشور الكامل على مواقعها أو مستودعاتها الخاصة. وفي هذه الحالات، تقدم منصة AKSP معلومات وصفية عن المنشور ورابطًا إلى المصدر الأصلي متى كان متاحًا.

افتح سجل المنشور واتبع رابط "المصدر" أو "النص الكامل (PDF)" للوصول إلى الوثيقة.`],
          [`ما اللغات التي تتوفر بها منصة AKSP؟`,
            `تتوفر واجهة المنصة بالإنجليزية والفرنسية والعربية والبرتغالية والإسبانية. ويمكن للمستخدمين اختيار لغة الواجهة من قائمة اللغات أعلى الموقع.

وتتوفر المنشورات عمومًا بلغاتها الأصلية. ويتوقف توفرها بلغات أخرى على النسخ التي تقدمها المؤسسات المساهمة.`],
          [`كيف أستشهد بمنشور وجدته في AKSP؟`,
            `ينبغي للمستخدمين ذكر المؤلف الأصلي أو المؤسسة الناشرة، وعنوان المنشور، وسنة النشر، ورابط المنشور أو معرّفه الدائم متى كان متاحًا.

وتقدم سجلات المنشورات معلومات وصفية تساعد المستخدمين على إعداد المراجع بأسلوب التوثيق الذي يفضلونه.`],
          [`ماذا أفعل إذا لم أعثر على منشور معين؟`,
            `جرّب كلمات مفتاحية أخرى، أو أزل عوامل التصفية غير الضرورية، أو تصفح المجموعات ذات الصلة.

وإذا ظل المنشور غير متاح، يمكنك الاتصال بوحدة إدارة المعرفة لاقتراح النظر في إضافته أو لطلب المساعدة في العثور على موارد ذات صلة.`],
        ]],
        [`الشراكات والمساهمات المؤسسية`, [
          [`من يمكنه أن يصبح مؤسسة مساهمة؟`,
            `ترحب منصة AKSP بالتعاون مع المؤسسات التي تنتج معارف ذات صلة بأفريقيا، ومنها:

- الجماعات الاقتصادية الإقليمية
- أجهزة الاتحاد الأفريقي ومؤسساته المتخصصة
- المؤسسات الحكومية
- الجامعات والمؤسسات الأكاديمية
- مراكز البحوث ومراكز الفكر
- وكالات الأمم المتحدة والمنظمات الدولية
- شركاء التنمية
- منظمات المجتمع المدني
- الجمعيات المهنية`],
          [`لماذا ينبغي لمؤسستنا المساهمة في AKSP؟`,
            `بالمساهمة في AKSP، تصبح المؤسسات جزءًا من منظومة قارية لتبادل المعارف تعزز الوصول إلى المعارف الأفريقية.

ويمكن للمؤسسات المساهمة الاستفادة مما يلي:

- زيادة ظهور منشوراتها على الصعيدين القاري والدولي.
- تيسير الوصول إلى بحوثها والعثور عليها.
- التعريف بأعمالها لدى صانعي السياسات ومسؤولي الاتحاد الأفريقي والباحثين والعاملين في مجال التنمية.
- نشر معارفها وخبراتها المؤسسية على نطاق أوسع.
- فرص للتعاون وتبادل المعارف.
- دعم إتاحة المنشورات على المدى الطويل، عند الاتفاق على ذلك.
- الإسهام في أجندة التنمية الأفريقية ووضع السياسات القائمة على الأدلة.`],
          [`هل تدفع المؤسسات رسومًا مقابل المساهمة؟`,
            `لا. لا توجد رسوم على المؤسسات للمشاركة في AKSP أو للمساهمة بالموارد المعرفية المستوفية للشروط.

وتشجع المنصة التعاون المؤسسي ونشر المعرفة دعمًا لتنمية أفريقيا.`],
          [`كيف يمكن لمؤسستي أن تصبح شريكًا مساهمًا؟`,
            `ندعو المؤسسات المهتمة إلى الاتصال بوحدة إدارة المعرفة في مفوضية الاتحاد الأفريقي على العنوان [km@africanunion.org](mailto:km@africanunion.org).

وستتواصل وحدة إدارة المعرفة مع المؤسسة لمناقشة منشوراتها وترتيبات المساهمة ومجالات التعاون الممكنة.`],
          [`ما المعلومات التي ينبغي أن تقدمها المؤسسات المساهمة؟`,
            `ينبغي للمؤسسات تقديم معلومات وصفية عن منشوراتها، ومنها:

- عنوان المنشور
- المؤلف أو المؤسسة الناشرة
- تاريخ النشر
- الملخص
- اللغة
- الكلمات المفتاحية أو المجالات الموضوعية ذات الصلة، إن وجدت
- رابط المنشور الأصلي
- معلومات حقوق التأليف والنشر أو الترخيص، عند الاقتضاء

ونشجع المؤسسات المساهمة على تقديم نسخ رقمية كاملة النص متى كانت تملك الحقوق اللازمة للإذن باستضافتها ونشرها.`],
          [`هل يمكن للمؤسسات المساهمة دون نقل ملفات منشوراتها؟`,
            `نعم. يمكن للمؤسسات تقديم معلومات وصفية وروابط إلى المنشورات المستضافة على مواقعها أو مستودعاتها الرقمية.

وبذلك يمكن العثور على مواردها المعرفية من خلال AKSP مع احتفاظها بالتحكم في منشوراتها الأصلية.`],
          [`هل يمكن للباحثين الأفراد المساهمة بمنشورات؟`,
            `يمكن للباحثين والمؤلفين الأفراد اقتراح منشورات ذات صلة للنظر فيها بالاتصال بوحدة إدارة المعرفة.

ويخضع إدراجها لسياسة المجموعات الخاصة بالمنصة وإجراءات مراجعة المحتوى وحقوق الملكية الفكرية المعمول بها.`],
          [`كيف تُختار المنشورات لإدراجها؟`,
            `تُختار المنشورات وتُراجع وفقًا لسياسة مجموعات AKSP، مع مراعاة صلتها بأولويات التنمية في أفريقيا وتغطيتها الموضوعية ومصدرها وإمكانية الوصول إليها وحقوق الملكية الفكرية المعمول بها.

وتُنظَّم الموارد المقبولة على نحو ييسّر العثور عليها واستخدامها.`],
          [`هل يمكن للمؤسسة المساهمة طلب تحديث منشوراتها؟`,
            `نعم. يمكن للمؤسسات المساهمة الاتصال بوحدة إدارة المعرفة لطلب تصحيح معلومات المنشورات أو إضافة نسخ محدّثة من الوثائق أو استبدال الروابط القديمة.`],
        ]],
        [`حقوق التأليف والنشر وجودة المحتوى والاستخدام المسؤول`, [
          [`من يملك حقوق التأليف والنشر للمنشورات المتاحة على AKSP؟`,
            `تظل حقوق التأليف والنشر ملكًا للمؤلفين أو الناشرين أو أصحاب الحقوق المعنيين ما لم يُذكر خلاف ذلك.

ولا يؤدي إدراج منشور في AKSP إلى نقل حقوق ملكيته الفكرية إلى مفوضية الاتحاد الأفريقي.`],
          [`هل يمكنني استنساخ المنشورات الموجودة في AKSP أو إعادة توزيعها؟`,
            `يخضع استنساخ المنشورات وإعادة توزيعها وإعادة استخدامها لشروط حقوق التأليف والنشر والترخيص والاستخدام التي يضعها أصحاب الحقوق المعنيون.

ونشجع المستخدمين على الاطلاع على معلومات الترخيص المرتبطة بكل منشور والحصول على إذن عند اللزوم.`],
          [`هل يعني الإدراج في AKSP تأييدًا من الاتحاد الأفريقي؟`,
            `لا. الغرض من إدراج المنشورات في AKSP هو تيسير تبادل المعارف والبحث والحوار المستنير.

والآراء والنتائج والتوصيات الواردة في كل منشور هي آراء مؤلفيه أو المؤسسات الناشرة له، ولا تعكس بالضرورة المواقف الرسمية للاتحاد الأفريقي أو مفوضية الاتحاد الأفريقي.`],
          [`هل تتحقق منصة AKSP من دقة كل منشور؟`,
            `تخضع المنشورات لعملية اختيار ومراجعة قبل إدراجها في المنصة. غير أن المؤلفين والمؤسسات الناشرة يظلون مسؤولين عن دقة منشوراتهم ومنهجيتها ونتائجها واستنتاجاتها.

ونشجع المستخدمين على تقييم المعلومات تقييمًا نقديًا والرجوع إلى مصادر إضافية عند الاقتضاء.`],
          [`كيف أبلّغ عن مسألة تتعلق بحقوق التأليف والنشر أو عن معلومات غير صحيحة؟`,
            `يمكن للمستخدمين وأصحاب الحقوق الإبلاغ عن مسائل حقوق التأليف والنشر أو الأوصاف غير الدقيقة أو الروابط المعطلة أو غيرها من المسائل المتعلقة بالمحتوى عبر [km@africanunion.org](mailto:km@africanunion.org).

يُرجى ذكر عنوان المنشور ورابطه في AKSP ووصف للمشكلة.`],
        ]],
        [`إمكانية الوصول والدعم الفني والاتصال`, [
          [`هل يمكنني استخدام AKSP على جهاز محمول؟`,
            `يمكن الوصول إلى AKSP عبر متصفح الويب على أجهزة الحاسوب المكتبية والمحمولة والأجهزة اللوحية والهواتف الذكية.`],
          [`هل توفر المنصة خصائص لتيسير الوصول؟`,
            `تلتزم منصة AKSP بتعزيز الوصول الشامل إلى الموارد المعرفية. ويمكن للمستخدمين استكشاف [إعدادات إمكانية الوصول](/info/accessibility) المتاحة لتيسير تصفحهم.

وقد تختلف إمكانية الوصول إلى كل منشور حسب صيغة الوثائق التي تقدمها المؤسسات المساهمة وجودتها.`],
          [`ماذا أفعل إذا كان رابط المنشور لا يعمل؟`,
            `يُرجى إبلاغ وحدة إدارة المعرفة بالروابط المعطلة، مع ذكر عنوان المنشور ورابط سجله في AKSP.

وسيساعد ذلك الفريق على مراجعة معلومات المنشور وتحديثها.`],
          [`كيف أقترح منشورًا جديدًا أو مؤسسة جديدة؟`,
            `نشجع المستخدمين على اقتراح منشورات ذات صلة ومؤسسات بحثية ومراكز فكر وغيرها من شركاء المعرفة المحتملين.

ويمكن إرسال الاقتراحات إلى وحدة إدارة المعرفة على العنوان [km@africanunion.org](mailto:km@africanunion.org).`],
          [`كيف أرسل ملاحظاتي أو أطلب المساعدة؟`,
            `ترحب وحدة إدارة المعرفة بالملاحظات والاقتراحات والاستفسارات التي تسهم في تحسين المنصة وتوسيع مجموعاتها المعرفية.

**وحدة إدارة المعرفة**
مديرية المعلومات والاتصال
مفوضية الاتحاد الأفريقي
أديس أبابا، إثيوبيا

**البريد الإلكتروني:** [km@africanunion.org](mailto:km@africanunion.org)
**الموقع الإلكتروني:** [https://akb.au.int](https://akb.au.int/)
**ساعات العمل:** من الاثنين إلى الجمعة، 08:00-17:00 (بتوقيت أديس أبابا)`],
        ]],
      ],
    },
  },
};

// Questions in each FAQ section; the same numbers are in FaqComponent (src/app/aksp/about.component.ts)
const SIZES = [7, 10, 9, 5, 5];

for (const [lang, { about, disclaimer, faq }] of Object.entries(T)) {
  const sizes = faq.sections.map(([, questions]) => questions.length);
  if (String(sizes) !== String(SIZES)) throw new Error(`texts-info.js: ${lang} FAQ has ${sizes} questions, expected ${SIZES}`);
  const out = module.exports[lang] = {
    'aksp.about.title': about.title, 'aksp.about.tagline': about.tagline,
    'aksp.about.body': about.body, 'aksp.about.contact': about.contact,
    'disclaimer.title': disclaimer.title, 'disclaimer.breadcrumbs': disclaimer.title, 'aksp.disclaimer.text': disclaimer.text,
    'faq.title': faq.title, 'aksp.faq.intro': faq.intro, 'aksp.faq.closing': faq.closing, 'aksp.faq.disclaimer': faq.disclaimer,
  };
  faq.sections.forEach(([title, questions], s) => {
    out[`aksp.faq.s${s + 1}`] = title;
    questions.forEach(([q, a], n) => {
      out[`aksp.faq.s${s + 1}.q${n + 1}`] = q;
      out[`aksp.faq.s${s + 1}.a${n + 1}`] = a;
    });
  });
}
