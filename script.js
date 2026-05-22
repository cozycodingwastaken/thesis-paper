const STORAGE_KEY = "thesisWorkspaceDraftV2";

const chapters = [
	{ id: "ch1", label: "Chapter 1: The Problem and Its Setting" },
	{ id: "ch2", label: "Chapter 2: Review of Related Literature and Studies" },
	{ id: "ch3", label: "Chapter 3: Research Methodology" },
	{ id: "ch4", label: "Chapter 4: Presentation, Analysis, and Interpretation of Data" },
	{ id: "ch5", label: "Chapter 5: Summary, Conclusion, and Recommendations" }
];

const figures = {
	encoder: {
		id: "encoder",
		title: "Figure 3 - Encoder Flowchart",
		src: "graphs/encoderflowchart.png",
		caption: "Encoder workflow for create, edit, validation, and soft-delete flow."
	},
	admin: {
		id: "admin",
		title: "Figure 4 - Admin Flowchart",
		src: "graphs/adminflowchart.png",
		caption: "Administrative governance flow including accounts, recycle bin, and QR generation."
	},
	tourist: {
		id: "tourist",
		title: "Figure 5 - Tourist Flowchart",
		src: "graphs/touristflowchart.png",
		caption: "Public user journey for QR access, map browsing, and multilingual exploration."
	},
	dfd: {
		id: "dfd",
		title: "Figure 6 - DFD Level 0",
		src: "graphs/dfdlevel0.png",
		caption: "Context-level data flow among tourist, encoder, admin, and storage services."
	},
	erd: {
		id: "erd",
		title: "Figure 7 - Entity Relationship Diagram",
		src: "graphs/erd.png",
		caption: "Logical data model showing entities and relationships for heritage data."
	},
	usecase: {
		id: "usecase",
		title: "Figure 8 - Use Case Diagram",
		src: "graphs/usecase.png",
		caption: "Actor-goal mapping across tourist, encoder, and admin roles."
	}
};

const fullGuideBySection = {
	"ch1-introduction": `Dissertation Guide - Chapter 1 Introduction
- Written in narrative form of 3 to 5 pages.
- Gives the scope and coverage of the study.
- Discusses a problem that needs a solution.
- Includes background of the study, identified problem reflecting the gap, argument on the need to solve the problem, summary of the solution, and writer credibility.`,
	"ch1-framework": `Dissertation Guide - Theoretical/Conceptual Framework and Research Paradigm
- In thesis work, conceptual framework is typically proven and aligned to theory.
- Framework must be accompanied by a research paradigm.
- IPO paradigm should show interrelationship among variables (cause-process-effect).
- Title and paradigm should be represented in a figure on a new page.`,
	"ch1-sop": `Dissertation Guide - Statement of the Problem
- Present major problem then dissect into researchable sub-problems.
- Use interrogative form.
- Keep alignment to What, Why, When, and How (WWWH).`,
	"ch1-hypothesis": `Dissertation Guide - Hypothesis(es)
- Determine if null or alternative form based on proposition.
- Qualitative studies may have no hypothesis.
- Hypothesis must be theory-derived and empirically testable.`,
	"ch1-significance": `Dissertation Guide - Significance of the Study
- State what, where, when, and who benefits from the study.
- Beneficiaries should match intended stakeholders in the scope of work.`,
	"ch1-scope": `Dissertation Guide - Scope and Delimitations
- Define boundaries, constraints, level, and depth of analysis.
- State included/excluded topics, population/sample, timeframe, and related variables.
- Clarify both scope and delimitation conditions.`,
	"ch1-definitions": `Dissertation Guide - Definition of Terms
- Use operational definitions in the context of the study.
- Arrange terms alphabetically.
- Maintain consistent and parallel construction.
- Acknowledge secondary sources when definitions are borrowed.`,
	"ch2-rll": `Dissertation Guide - Chapter 2 RRL
- Use only essential gist of sources; avoid verbosity.
- Paraphrase; do not copy verbatim.
- Organize thematically based on title and statement of the problem.
- Use recent sources and follow APA citation style.`,
	"ch2-synthesis": `Dissertation Guide - Chapter 2 Synthesis
- End review with a synthesis or concluding statement.
- Synthesis must connect reviewed evidence to the study rationale.`,
	"ch3-design": `Dissertation Guide - Chapter 3 Research Design
- Describe methods clearly for repeatability and validation.
- State method used for each research problem.
- Proposal uses present tense; final paper uses past tense (except conclusions).`,
	"ch3-locale-population": `Dissertation Guide - Locale, Population, and Sampling
- Describe locale condition relevant to the chosen population.
- Define sample characteristics (number and identity).
- Explain sampling technique and actual sampling steps in detail.`,
	"ch3-instrumentation": `Dissertation Guide - Research Instrumentation
- Describe instruments/materials and why each is used.
- If non-standardized instruments are used, include validation details.
- If adapted tools are used, provide proper referencing.`,
	"ch3-procedures-flowcharts": `Dissertation Guide - Data Gathering Procedures
- Document procedures accurately and step-by-step for repeatability.
- Reflect timeframe of conduct where possible.
- Place figures near discussion points and explain what they represent.`,
	"ch3-dfd": `Dissertation Guide - Tables and Figures Usage
- Place figure/table near first mention.
- Number consecutively.
- Discuss highlights, not every detail.
- Keep complex visuals concise in body; move very complex items to appendices if needed.`,
	"ch3-erd-usecase": `Dissertation Guide - Diagram Explanation
- Explain diagram purpose and relevance to system validation.
- Keep textual interpretation aligned to research methodology and system requirements.`,
	"ch3-stats-ethics": `Dissertation Guide - Statistical Treatment and Ethics
- Enumerate statistical tools per problem and include source references.
- Ensure indicators are sample-derived.
- Observe ethical standards: proper citation, informed consent, and intellectual honesty.`,
	"ch4-results": `Dissertation Guide - Chapter 4 Results and Interpretation
- Discuss findings in the sequence of the statement of the problem.
- Present data textually with tables/figures as support.
- Interpret findings using literature and current developments.
- Discuss acceptance/rejection of null hypothesis as applicable.`,
	"ch4-figures-tables": `Dissertation Guide - Tables and Figures in Chapter 4
- Use mostly horizontal rules.
- Refer to visuals by number in text.
- Highlight key values (highest, lowest, average, median).
- Place visual near discussion and avoid unnecessary visual decoration.`,
	"ch5-summary": `Dissertation Guide - Summary of Findings
- Use past tense.
- Write in narrative form (about one to two pages).
- Follow the sequence of Chapter 4 problem-based findings.`,
	"ch5-conclusion": `Dissertation Guide - Conclusion
- Base conclusions on findings.
- Ensure each conclusion corresponds to a finding.
- Use present tense for final conclusion statements.`,
	"ch5-recommendations": `Dissertation Guide - Recommendations
- Recommendations should follow findings and conclusions.
- Direct recommendations to target beneficiaries.
- Keep them feasible, practical, and specific.
- End with areas for further study.`
};

const fullDraftBySection = {
	"ch1-introduction": `Culture is the foundation of a nation and is the collection of traditions, beliefs, practices, and values all of which define the identity of a population. Cultural manifestations in the Philippine setting can be taken as a living testimony to a diverse history and heritage of the nation. From the rich weaving culture of the Cordilleras, the dance-like rhythms of the Visayas to the beautiful beaches and mountains of Palawan, all of these have all the indications of high pride and ingenuity among Filipinos. However, due to the fast-technological development and globalization of the world, we can deduct that the cultural knowledge is lost on the younger generation. Along with that, these cultures remain unappreciated and one can easily lose interest since the way to spread knowledge has not yet caught up to modern standards. The rise of social media and entertainment-based channels have shifted the attention of the masses, especially among the students, to content that is foreign and commercial based which has added to the growing sense of detachment to the Filipino cultural identity.

Cultural maintenance and marketing require regular and available education. Traditionally, cultural education in the Philippines had been limited to pedagogical textbooks and museum visits as well as local festivals. Although these approaches have their own inherent merit, they do not often reach the masses of people including those whose education and communication are dependent on digital platforms. Furthermore, many cultural bodies and organizations still use traditional methods of documentation, and hence, reduced access to cultural resources by the masses. Therefore, a vast separation still exists between the rich cultural heritage and its availability in the digital age. With the rapid global modernization, the lack of a communicative and centralized site devoted to Filipino culture appears even more conspicuous.

The issue, outlined in this research, is the lack of an educational and comprehensive digital platform that actively facilitates the idea of Filipino cultural awareness and cultural preservation. Despite the fact that several websites and social media pages promote tourism or local attractions, few of them revolve around the pedagogical and interactive delivery of Filipino culture. Current online efforts often focus on tourism marketing or promotional events and thus miss the informative aspect and cultural histories through which Filipino heritage is formed. Such a gap emphasizes the necessity of a platform that does not only spread information, but also triggers communication and understanding among the users.

Specifically, there is an urgent need for a convenient digital enclave where students and teachers, as well as the general community, can read, study, and enjoy the Filipino culture on an interactive level and acceptably. This would fill existing gaps, creating a greater awareness of the cultural world and long-term involvement with the rich heritage of the nation.

As a solution to the recognized gap, the researchers came up with the idea of Posturang Kultura: An Integrated Mobile Framework For Cultural Heritage Mapping With Multi-language Support: Integrated Mobile and Desktop Framework for Cultural Heritage Mapping with Multi-Language Support, a hybrid mobile application and desktop-based cultural platform aimed at preserving and popularizing Filipino cultural heritage by means of digital transformation. The site provides the user with exhaustive content about the conventional aspects, local artistic forms, historical backgrounds, and other cultural forms throughout the Philippine archipelago. The combination of multimedia resources, academic material, and easy navigation systems, now made even more direct through its unique QR code feature, makes the system more of an interactive learning space that makes culture not only reachable but also very intriguing.

The current research paper discusses the design, development and testing of the mobile and desktop application and evaluates effectiveness in fostering cultural appreciation and awareness.`,
	"ch1-framework": `Posturang Kultura: An Integrated Mobile Framework For Cultural Heritage Mapping With Multi-language Support: Integrated Mobile and Desktop Framework for Cultural Heritage Mapping with Multi-Language Support is fundamentally driven by the practical need to create a bridge and close the gap between our rich Filipino cultural heritage and the digital tools used in the modern generation. When having data online simply is not enough, we must address the core problem of utility and access. This study is a practice of applied research, as it is focused on delivering a functional and impactful solution to our client, the City Tourism Office.

Our framework is built upon three core concepts: Access, Authenticity, and Sustainability. These three concepts guide the Input-Process-Output (IPO) Model. Our vision is to make the platform act as a dynamic learning tool that transforms how tourists and locals learn about their surroundings. Our core concept is the implementation of a distinct QR code direct linking feature.

To make sure our information is consistent and reliable, our framework utilizes Authenticity and Cultural Mapping. Since our data will come from an official body responsible for gathering and validating cultural data across the province, we can guarantee that all information will have utmost accuracy, recognized officially and regionally relevant.

By keeping our focus on modernization and security, we are creating a way to give the platform long-term sustainability. As shown in our Input-Process-Output Model, these concepts guide development, evaluation, and delivery, ensuring that the framework is not only functional, but also culturally effective.

This research fundamentally follows a Pragmatic Research Paradigm focused on utility of outcomes and practical problem solving through SDLC and user-centered evaluation.`,
	"ch1-sop": `This paper aims at offering a solution to the unstructured and de-centralized condition of Puerto Princesa's rich natural and cultural heritage. The major problems identified include the lack of documentation, use of manual record keeping, and lack of integrated technological platform.

The study suggests that a multilingual mobile and desktop framework of cultural heritage mapping, named Posturang Kultura: An Integrated Mobile Framework For Cultural Heritage Mapping With Multi-language Support, should be elaborated. The system will computerize, formalize and concentrate heritage information, thus creating a platform to manage tourism and cultural offices in addition to providing an accessible mobile interface that is simple to use by the population.

In particular, the following questions will be answered in this study:
1. What are the current issues and constraints in the current systems of recording, taking care of, and marketing the cultural heritage of Puerto Princesa City?
2. What is the rationale behind the need to have an integrated mobile and desktop framework to enhance the accessibility, security, and organisation of cultural heritage data?
3. How can Posturang Kultura: An Integrated Mobile Framework For Cultural Heritage Mapping With Multi-language Support optimize the management of cultural data among the administrative users when it is implemented and facilitate the awareness of locals and tourists?
4. What is the effectiveness of the developed system in regards to its functionality, usability, reliability, and general contribution to the cultural preservation and promotion in Puerto Princesa City?`,
	"ch1-hypothesis": `Hypothesis
The research approach is based on the fact that a mobile and desktop-based system with multi-language capability can significantly improve the management, documentation, and access of cultural heritage information in the city of Puerto Princesa. Posturang Kultura is committed to addressing the issues of incomplete data, inaccessible data, and the lack of technological incorporation of cultural information management.

Null Hypothesis (H0):
There is no significant difference in usability, functionality, reliability and efficiency of the heritage data management system before and after installation.`,
	"ch1-significance": `Significance of the Study
The proposed system was created to assist the Puerto Princesa City Tourism Management Office in digitizing, storing, and marketing cultural heritage resources.

For the community, local heritage is preserved and made more visible to the public through a permanent and centralized digital archive.

For the city, the system supports local economy and city branding by providing a modern multi-language cultural interface.

For the researchers, this study provides hands-on experience in modified iterative SDLC, hybrid platform development, and stakeholder management in LGU context.

For future researchers, documentation including flowcharts, DFD, UCD, and ERD plus mixed-method results provides a strong baseline model.

For tourists, direct linking from QR codes and multi-language support improves access, understanding, and engagement.`,
	"ch1-scope": `Scope and Delimitations
Scope:
The study covers design, development, and testing of an integrated mobile and desktop cultural heritage mapping application for Puerto Princesa City.

The desktop module supports City Tourism and Cultural Affairs Office staff and encoders in registering, classifying, validating, and archiving cultural and natural resources.

The mobile module serves community users, tourists, scholars, and educators with multilingual interface, cultural map, search/filter, and QR code integration.

The work also includes usability/performance assessment and coordination with local offices for authentic datasets.

Limitations:
The system scope is geographically focused on Puerto Princesa City and depends on official data quality and availability. Public web portal, real-time GIS synchronization, AI recommendations, advanced analytics, and large-scale interoperability are outside this phase due to time and resource constraints.`,
	"ch1-definitions": `Definition of Terms
Accessibility - The system's ability to allow users, including tourists, locals, and researchers, to access cultural information through mobile and desktop platforms.
Administrator - Official employees from the Puerto Princesa Tourism Management Office responsible for managing records in the desktop system.
Authentic Cultural Data - Verified and credible cultural and natural heritage information from legitimate sources.
Cultural Heritage - Tangible and intangible assets documented within the system.
Cultural Mapping - Digital collection and visualization of cultural and natural heritage data.
Cultural Sustainability - Long-term preservation and promotion through digital tools.
Database Management System - Repository handling organized, accurate, and secure information management.
Digital Preservation - Safeguarding heritage data in a secure digital environment.
Multi-Language Support - Capacity to present cultural data in multiple languages.
QR Code Integration - Linking physical heritage to digital entries for instant retrieval.
System Usability - Ease of user interaction and navigation for heritage information use.`,
	"ch2-rll": `CHAPTER 2 - REVIEW OF RELATED LITERATURE AND STUDIES
Heritage preservation faces a significant hurdle in its need for accurate documentation, conservation, and promotion (Barrile et al., 2023). The study on Reggio Calabria shows that low-cost automated GIS integration can support updatable monitoring and management.

Digital technology also supports long-term preservation of museum and heritage materials (Sharma and Sharma, 2025), with emphasis on quality digitization, automation, and reusable archival data.

In the Philippines, cultural mapping is crucial for preserving tangible and intangible heritage (Besmonte, 2022). Related studies note declining youth engagement and need for stronger policy-backed documentation.

Cultural mapping is also seen as a way to reveal local narratives and sense of place (Duxbury and Redaelli, 2020), while Cultural Mapping 4.0 supports destination identity analysis and tourism experience design (Eitzenberger et al., 2023).`,
	"ch2-synthesis": `Synthesis
The reviewed literature supports the feasibility and necessity of Posturang Kultura as a digital cultural preservation initiative. Evidence supports GIS-enabled mapping, user-centered interaction design, and secure governance requirements for public sector heritage systems. Overall, the sources collectively justify an integrated, practical, and secure LGU-centered platform for preservation, education, and cultural tourism support.`,
	"ch3-design": `CHAPTER 3 - RESEARCH METHODOLOGY
The research methods are mapped directly to project objectives using Applied Research and Systems Development. SDLC guides the phases of Analysis, Design, Development, Testing, and Implementation, ensuring the product is functional, traceable, and repeatable.

The study also uses Mixed-Methods Evaluation combining quantitative and qualitative methods to evaluate Access, Authenticity, and Sustainability. Quantitative surveys assess usability while interviews, focused group discussions, and technical logging assess administrative function and data integrity.

Research Design
The research employs a Design and Development Research (DDR) model executed through a mixed-methods approach under a Pragmatic Research Paradigm. The approach combines engineering process rigor and empirical evaluation for objective system validation.`,
	"ch3-locale-population": `Locale of the Study
The study is conducted in collaboration with the City Tourism Office of Puerto Princesa, focusing on cultural assets and tourism flows in municipal/provincial jurisdiction. The locale is characterized by rich but fragmented heritage inventory and need for a unified digital platform.

Population and Sampling
Population includes stakeholders directly involved with or knowledgeable about the system: administrators, encoders, cultural officers, tourism personnel, and end-users.

Sampling Technique
Purposive sampling is used to select participants with relevant expertise and direct system involvement.

Sampling Procedure
Participants were identified through office consultations, screened by inclusion criteria, recruited through purposive outreach, and complemented by snowball referrals.`,
	"ch3-instrumentation": `Research Instrumentation
The text currently includes a placeholder for instrumentation details followed by system requirements and technology stack.

System requirements define encoder desktop specifications and user smartphone specifications.

Technology stack described in the draft includes Flask, mobile framework (Flutter/React Native), SQLite, and recommended enhancements for ORM, UI libraries, security modules, multimedia optimization, deployment, testing, and hardware/server readiness.`,
	"ch3-procedures-flowcharts": `Data Gathering Procedures - Flowchart
A system flowchart was prepared to illustrate step-by-step processes in the platform, including login, domain selection, data browsing, and logout with decision points for verification checks.

Figure 3 - Encoder Flowchart
The encoder flowchart visualizes create/view-edit/delete logic, form validation, geospatial processing, and soft-delete mechanism with admin recovery control.

Figure 4 - Admin Flowchart
The admin flowchart details governance and security processes, including account CRUD, role management, password reset, recycle bin control, tag/form structure, and bulk QR generation.

Figure 5 - Tourist Flowchart
The tourist flowchart maps direct QR access and website discovery paths with multi-language and barangay filtering support for public users.`,
	"ch3-dfd": `Data Flow Diagram (DFD)
The DFD represents information flow from input to output within the platform, including data exchange among users, system processes, database, and external support entities.

Figure 6 - DFD Level 0
The context diagram defines system boundary and major exchanges between Tourist, Encoder, Admin, and LGU Cloud Storage, including essential inputs and outputs for operations and analytics.`,
	"ch3-erd-usecase": `Entity Relationship Diagram (ERD)
The ERD defines database structure, core entities, and relationships required for scalable and consistent heritage data handling.

Figure 7 - Entity Relationship Diagram
The diagram models entities such as Cultural Asset, User, Tag, and Form and validates relationship design for dynamic forms and geospatial mapping.

Use Case Diagram
The UCD defines actor interactions for administrators/encoders and public users.

Figure 8 - Use Case Diagram
The use case view maps primary actor goals and role separation including dependency between encoder delete action and admin recycle bin control.`,
	"ch3-stats-ethics": `Statistical Treatment
Survey responses are analyzed using mean calculations and percentage distributions to evaluate usability, accessibility, visual presentation, and reliability across user groups.

Ethical Considerations
The draft emphasizes integrity, respect, confidentiality, informed consent, data privacy compliance, and culturally respectful handling of indigenous and community-sourced materials.

It also highlights transparency of data use, right to withdraw, and responsible treatment of sensitive heritage information.`,
	"ch4-results": `No Chapter 4 narrative body is present in the provided paper.txt.

Use this section to paste your full Chapter 4 text once finalized. The dissertation guide is already mapped in the guide field to keep format alignment.`,
	"ch4-figures-tables": `No Chapter 4 tables-and-figures discussion text is present in the provided paper.txt.

Use this section to add the final Chapter 4 figure interpretation and table highlight narrative.`,
	"ch5-summary": `No Chapter 5 summary text is present in the provided paper.txt.

Paste your finalized Summary of Findings here once available.`,
	"ch5-conclusion": `No Chapter 5 conclusion text is present in the provided paper.txt.

Paste your finalized Conclusion here once available.`,
	"ch5-recommendations": `No Chapter 5 recommendations text is present in the provided paper.txt.

Paste your finalized Recommendations here once available.`
};

const sectionSeed = [
	{
		id: "ch1-introduction",
		chapterId: "ch1",
		label: "Introduction",
		guide: fullGuideBySection["ch1-introduction"],
		draft: fullDraftBySection["ch1-introduction"],
		action: "Reduce repetitive project title mentions and tighten paragraph transitions.",
		figures: []
	},
	{
		id: "ch1-framework",
		chapterId: "ch1",
		label: "Conceptual Framework and IPO",
		guide: fullGuideBySection["ch1-framework"],
		draft: fullDraftBySection["ch1-framework"],
		action: "Refine IPO block labels so they directly map to system modules and evaluator metrics.",
		figures: []
	},
	{
		id: "ch1-sop",
		chapterId: "ch1",
		label: "Statement of the Problem",
		guide: fullGuideBySection["ch1-sop"],
		draft: fullDraftBySection["ch1-sop"],
		action: "Map each SOP item to exact Chapter 4 result tables/figures.",
		figures: []
	},
	{
		id: "ch1-hypothesis",
		chapterId: "ch1",
		label: "Hypothesis",
		guide: fullGuideBySection["ch1-hypothesis"],
		draft: fullDraftBySection["ch1-hypothesis"],
		action: "Confirm if additional hypotheses are needed per specific objective.",
		figures: []
	},
	{
		id: "ch1-significance",
		chapterId: "ch1",
		label: "Significance of the Study",
		guide: fullGuideBySection["ch1-significance"],
		draft: fullDraftBySection["ch1-significance"],
		action: "Expand into separate paragraphs per beneficiary group for clarity.",
		figures: []
	},
	{
		id: "ch1-scope",
		chapterId: "ch1",
		label: "Scope and Delimitations",
		guide: fullGuideBySection["ch1-scope"],
		draft: fullDraftBySection["ch1-scope"],
		action: "Align all delimitations with what is realistically testable in Chapter 4.",
		figures: []
	},
	{
		id: "ch1-definitions",
		chapterId: "ch1",
		label: "Definition of Terms",
		guide: fullGuideBySection["ch1-definitions"],
		draft: fullDraftBySection["ch1-definitions"],
		action: "Finalize alphabetical ordering and remove placeholders from unfinished terms.",
		figures: []
	},
	{
		id: "ch2-rll",
		chapterId: "ch2",
		label: "Thematic Review of Related Literature",
		guide: fullGuideBySection["ch2-rll"],
		draft: fullDraftBySection["ch2-rll"],
		action: "Insert full APA in-text citations where needed and refine synthesis transitions.",
		figures: []
	},
	{
		id: "ch2-synthesis",
		chapterId: "ch2",
		label: "Synthesis",
		guide: fullGuideBySection["ch2-synthesis"],
		draft: fullDraftBySection["ch2-synthesis"],
		action: "Add one synthesis paragraph per major objective to tighten Chapter 2 to Chapter 3 flow.",
		figures: []
	},
	{
		id: "ch3-design",
		chapterId: "ch3",
		label: "Research Design",
		guide: fullGuideBySection["ch3-design"],
		draft: fullDraftBySection["ch3-design"],
		action: "Normalize tense for final manuscript and ensure methods match each SOP item.",
		figures: []
	},
	{
		id: "ch3-locale-population",
		chapterId: "ch3",
		label: "Locale, Population, and Sampling",
		guide: fullGuideBySection["ch3-locale-population"],
		draft: fullDraftBySection["ch3-locale-population"],
		action: "Complete participant counts and criteria in a concise, reproducible format.",
		figures: []
	},
	{
		id: "ch3-instrumentation",
		chapterId: "ch3",
		label: "Research Instrumentation",
		guide: fullGuideBySection["ch3-instrumentation"],
		draft: fullDraftBySection["ch3-instrumentation"],
		action: "Finalize instrument table and include validation process.",
		figures: []
	},
	{
		id: "ch3-procedures-flowcharts",
		chapterId: "ch3",
		label: "Data Gathering Procedures and Flowcharts",
		guide: fullGuideBySection["ch3-procedures-flowcharts"],
		draft: fullDraftBySection["ch3-procedures-flowcharts"],
		action: "Narrate each flowchart briefly and focus on branch decisions and control points.",
		figures: ["encoder", "admin", "tourist"]
	},
	{
		id: "ch3-dfd",
		chapterId: "ch3",
		label: "Data Flow Diagram",
		guide: fullGuideBySection["ch3-dfd"],
		draft: fullDraftBySection["ch3-dfd"],
		action: "Ensure each data flow arrow is named and matches described processes.",
		figures: ["dfd"]
	},
	{
		id: "ch3-erd-usecase",
		chapterId: "ch3",
		label: "ERD and Use Case Diagram",
		guide: fullGuideBySection["ch3-erd-usecase"],
		draft: fullDraftBySection["ch3-erd-usecase"],
		action: "Review relationship directions and ensure use cases reflect implemented constraints.",
		figures: ["erd", "usecase"]
	},
	{
		id: "ch3-stats-ethics",
		chapterId: "ch3",
		label: "Statistical Treatment and Ethical Considerations",
		guide: fullGuideBySection["ch3-stats-ethics"],
		draft: fullDraftBySection["ch3-stats-ethics"],
		action: "Fix formatting artifacts and cite Data Privacy Act and relevant institutional policies.",
		figures: []
	},
	{
		id: "ch4-results",
		chapterId: "ch4",
		label: "Presentation and Analysis of Data",
		guide: fullGuideBySection["ch4-results"],
		draft: fullDraftBySection["ch4-results"],
		action: "Populate with actual evaluation outputs and direct interpretation per problem statement.",
		figures: []
	},
	{
		id: "ch4-figures-tables",
		chapterId: "ch4",
		label: "Tables and Figures Discussion",
		guide: fullGuideBySection["ch4-figures-tables"],
		draft: fullDraftBySection["ch4-figures-tables"],
		action: "Place small visuals near discussion and move complex tables to appendices when needed.",
		figures: ["encoder", "admin", "tourist", "dfd", "erd", "usecase"]
	},
	{
		id: "ch5-summary",
		chapterId: "ch5",
		label: "Summary of Findings",
		guide: fullGuideBySection["ch5-summary"],
		draft: fullDraftBySection["ch5-summary"],
		action: "Keep to one to two pages with strong alignment to Chapter 4 outputs.",
		figures: []
	},
	{
		id: "ch5-conclusion",
		chapterId: "ch5",
		label: "Conclusion",
		guide: fullGuideBySection["ch5-conclusion"],
		draft: fullDraftBySection["ch5-conclusion"],
		action: "Fuse related conclusions and remove claims not backed by data.",
		figures: []
	},
	{
		id: "ch5-recommendations",
		chapterId: "ch5",
		label: "Recommendations",
		guide: fullGuideBySection["ch5-recommendations"],
		draft: fullDraftBySection["ch5-recommendations"],
		action: "Prioritize realistic recommendations that the LGU and research team can implement.",
		figures: []
	}
];

const legacyIdMap = {
	intro: "ch1-introduction",
	framework: "ch1-framework",
	sop: "ch1-sop",
	definitions: "ch1-definitions",
	rll: "ch2-rll",
	methodology: "ch3-design",
	figures: "ch4-figures-tables"
};

const chapterTabsEl = document.getElementById("chapterTabs");
const sectionListEl = document.getElementById("sectionList");
const sectionTitleEl = document.getElementById("sectionTitle");
const sectionMetaEl = document.getElementById("sectionMeta");
const guidelineInput = document.getElementById("guidelineInput");
const draftInput = document.getElementById("draftInput");
const actionInput = document.getElementById("actionInput");
const sectionFiguresEl = document.getElementById("sectionFigures");

const saveBtn = document.getElementById("saveBtn");
const exportBtn = document.getElementById("exportBtn");
const resetBtn = document.getElementById("resetBtn");
const importInput = document.getElementById("importInput");

const state = {
	sections: loadSections(),
	selectedChapterId: "ch1",
	selectedSectionId: null
};

function cloneSeed() {
	return structuredClone(sectionSeed);
}

function loadSections() {
	const raw = localStorage.getItem(STORAGE_KEY);
	if (!raw) {
		return cloneSeed();
	}

	try {
		const parsed = JSON.parse(raw);
		const parsedSections = Array.isArray(parsed) ? parsed : parsed.sections;
		if (!Array.isArray(parsedSections) || parsedSections.length === 0) {
			return cloneSeed();
		}
		return mergeWithSeed(parsedSections);
	} catch {
		return cloneSeed();
	}
}

function mergeWithSeed(imported) {
	const next = cloneSeed();
	const map = new Map();

	imported.forEach((item) => {
		if (!item || typeof item !== "object") {
			return;
		}
		const directId = typeof item.id === "string" ? item.id : "";
		const mappedId = legacyIdMap[directId] || directId;
		if (mappedId) {
			map.set(mappedId, item);
		}
	});

	return next.map((seed) => {
		const saved = map.get(seed.id);
		if (!saved) {
			return seed;
		}

		const savedGuide = typeof saved.guide === "string" ? saved.guide : "";
		const savedDraft = typeof saved.draft === "string" ? saved.draft : "";

		const hasOldSummaryGuide =
			savedGuide === "Narrative form, 3-5 pages, with gap, need, solution, and credibility." ||
			savedGuide === "State inputs, process, and outputs clearly; align framework with paradigm." ||
			savedGuide === "Use interrogative, researchable questions that match methods and results." ||
			savedGuide === "Summarize whole study and present findings in SOP sequence.";

		const hasOldSummaryDraft =
			savedDraft.startsWith("The study uses Design and Development Research") ||
			savedDraft.startsWith("The framework is anchored on Access") ||
			savedDraft.startsWith("Existing evidence indicates") ||
			savedDraft.startsWith("Draft Chapter 4 content can be filled") ||
			savedDraft.startsWith("Add concise narrative summary") ||
			savedDraft.length < 260;

		return {
			...seed,
			guide: hasOldSummaryGuide ? seed.guide : (savedGuide || seed.guide),
			draft: hasOldSummaryDraft ? seed.draft : (savedDraft || seed.draft),
			action: typeof saved.action === "string" ? saved.action : seed.action
		};
	});
}

function persist() {
	const payload = {
		version: 2,
		savedAt: new Date().toISOString(),
		sections: state.sections
	};
	localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

function getChapterSections(chapterId) {
	return state.sections.filter((section) => section.chapterId === chapterId);
}

function getCurrentSection() {
	const fallback = getChapterSections(state.selectedChapterId)[0] || state.sections[0];
	return state.sections.find((item) => item.id === state.selectedSectionId) || fallback;
}

function renderChapterTabs() {
	chapterTabsEl.innerHTML = "";
	chapters.forEach((chapter) => {
		const btn = document.createElement("button");
		btn.type = "button";
		btn.className = "chapter-tab";
		if (chapter.id === state.selectedChapterId) {
			btn.classList.add("active");
		}
		btn.textContent = chapter.label;
		btn.addEventListener("click", () => {
			state.selectedChapterId = chapter.id;
			const firstSection = getChapterSections(chapter.id)[0];
			if (firstSection) {
				state.selectedSectionId = firstSection.id;
			}
			renderChapterTabs();
			renderSectionList();
			renderEditor();
		});
		chapterTabsEl.appendChild(btn);
	});
}

function renderSectionList() {
	sectionListEl.innerHTML = "";
	const chapterSections = getChapterSections(state.selectedChapterId);
	chapterSections.forEach((section, idx) => {
		const btn = document.createElement("button");
		btn.type = "button";
		btn.className = "section-link";
		if (section.id === state.selectedSectionId) {
			btn.classList.add("active");
		}
		btn.textContent = `${idx + 1}. ${section.label}`;
		btn.addEventListener("click", () => {
			state.selectedSectionId = section.id;
			renderSectionList();
			renderEditor();
		});
		sectionListEl.appendChild(btn);
	});
}

function makeFigureCard(figure) {
	const card = document.createElement("article");
	card.className = "graph-card";

	const title = document.createElement("h3");
	title.textContent = figure.title;

	const controls = document.createElement("div");
	controls.className = "graph-controls";

	const label = document.createElement("span");
	label.textContent = "View:";

	const toggleBtn = document.createElement("button");
	toggleBtn.type = "button";
	toggleBtn.textContent = "Split 2x2";

	controls.append(label, toggleBtn);

	const visualWrap = document.createElement("div");
	const caption = document.createElement("p");
	caption.className = "helper";
	caption.textContent = figure.caption;

	let splitMode = false;

	function renderFull() {
		visualWrap.innerHTML = "";
		const img = document.createElement("img");
		img.className = "graph-full";
		img.alt = figure.title;
		img.src = figure.src;
		visualWrap.appendChild(img);
	}

	function renderSplit() {
		visualWrap.innerHTML = "";
		const grid = document.createElement("div");
		grid.className = "tile-grid";

		const positions = ["0% 0%", "100% 0%", "0% 100%", "100% 100%"];
		positions.forEach((pos, idx) => {
			const tile = document.createElement("div");
			tile.className = "tile";
			tile.style.backgroundImage = `url(${figure.src})`;
			tile.style.backgroundPosition = pos;
			if (idx === positions.length - 1) {
				tile.classList.add("no-continue");
			}
			grid.appendChild(tile);
		});
		visualWrap.appendChild(grid);
	}

	toggleBtn.addEventListener("click", () => {
		splitMode = !splitMode;
		toggleBtn.textContent = splitMode ? "Show Full" : "Split 2x2";
		if (splitMode) {
			renderSplit();
			return;
		}
		renderFull();
	});

	renderFull();
	card.append(title, controls, visualWrap, caption);
	return card;
}

function renderFiguresForSection(section) {
	sectionFiguresEl.innerHTML = "";
	if (!Array.isArray(section.figures) || section.figures.length === 0) {
		const note = document.createElement("div");
		note.className = "empty-figures";
		note.textContent = "No figure mapped to this subsection yet.";
		sectionFiguresEl.appendChild(note);
		return;
	}

	section.figures.forEach((figureId) => {
		const figure = figures[figureId];
		if (!figure) {
			return;
		}
		sectionFiguresEl.appendChild(makeFigureCard(figure));
	});
}

function renderEditor() {
	const section = getCurrentSection();
	state.selectedSectionId = section.id;
	sectionTitleEl.textContent = section.label;
	const chapter = chapters.find((item) => item.id === section.chapterId);
	sectionMetaEl.textContent = `${chapter ? chapter.label : section.chapterId} | Editable`;
	guidelineInput.value = section.guide;
	draftInput.value = section.draft;
	actionInput.value = section.action;
	renderFiguresForSection(section);
}

function updateCurrentSection() {
	const section = getCurrentSection();
	section.guide = guidelineInput.value;
	section.draft = draftInput.value;
	section.action = actionInput.value;
}

function download(filename, text) {
	const blob = new Blob([text], { type: "application/json" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();
	a.remove();
	URL.revokeObjectURL(url);
}

guidelineInput.addEventListener("input", updateCurrentSection);
draftInput.addEventListener("input", updateCurrentSection);
actionInput.addEventListener("input", updateCurrentSection);

saveBtn.addEventListener("click", () => {
	updateCurrentSection();
	persist();
	saveBtn.textContent = "Saved";
	setTimeout(() => {
		saveBtn.textContent = "Save Draft";
	}, 1000);
});

exportBtn.addEventListener("click", () => {
	updateCurrentSection();
	const payload = {
		version: 2,
		exportedAt: new Date().toISOString(),
		sections: state.sections
	};
	download("thesis-workspace-export.json", JSON.stringify(payload, null, 2));
});

resetBtn.addEventListener("click", () => {
	const confirmed = window.confirm("Reset all chapters and sections to base content?");
	if (!confirmed) {
		return;
	}
	state.sections = cloneSeed();
	state.selectedChapterId = "ch1";
	state.selectedSectionId = getChapterSections("ch1")[0].id;
	persist();
	renderChapterTabs();
	renderSectionList();
	renderEditor();
});

importInput.addEventListener("change", (event) => {
	const [file] = event.target.files;
	if (!file) {
		return;
	}

	const reader = new FileReader();
	reader.onload = (loadEvent) => {
		try {
			const data = JSON.parse(loadEvent.target.result);
			const importedSections = Array.isArray(data) ? data : data.sections;
			if (!Array.isArray(importedSections) || importedSections.length === 0) {
				throw new Error("Invalid format");
			}
			state.sections = mergeWithSeed(importedSections);
			state.selectedChapterId = "ch1";
			state.selectedSectionId = getChapterSections("ch1")[0].id;
			persist();
			renderChapterTabs();
			renderSectionList();
			renderEditor();
			window.alert("Import successful.");
		} catch {
			window.alert("Import failed. Use a valid workspace JSON export.");
		}
	};

	reader.readAsText(file);
	importInput.value = "";
});

function init() {
	state.selectedChapterId = chapters[0].id;
	const firstSection = getChapterSections(state.selectedChapterId)[0] || state.sections[0];
	state.selectedSectionId = firstSection.id;
	renderChapterTabs();
	renderSectionList();
	renderEditor();
}

init();
