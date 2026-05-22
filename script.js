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

const sectionSeed = [
	{
		id: "ch1-introduction",
		chapterId: "ch1",
		label: "Introduction",
		guide: "Narrative form, 3-5 pages, with gap, need, solution, and credibility.",
		draft:
			"Culture is the foundation of a nation and is the collection of traditions, beliefs, practices, and values all of which define the identity of a population. Cultural manifestations in the Philippine setting can be taken as a living testimony to a diverse history and heritage of the nation.\n\nThe issue identified in this research is the lack of an educational, centralized digital platform that actively supports Filipino cultural awareness and preservation. Existing online efforts often focus on tourism promotions and miss the interactive educational aspect of heritage learning.\n\nAs a response, the researchers propose Posturang Kultura, an integrated mobile and desktop framework for cultural heritage mapping with multi-language support. The platform combines multimedia resources, easy navigation, and QR direct linking for context-aware cultural learning.",
		action: "Reduce repetitive project title mentions and tighten paragraph transitions.",
		figures: []
	},
	{
		id: "ch1-framework",
		chapterId: "ch1",
		label: "Conceptual Framework and IPO",
		guide: "State inputs, process, and outputs clearly; align framework with paradigm.",
		draft:
			"The framework is anchored on Access, Authenticity, and Sustainability. It uses a practical IPO view where validated cultural data enters the system, is processed through tagging, verification, storage, security, and multilingual transformation, then presented as accessible cultural knowledge outputs for users and decision support for the City Tourism Office.",
		action: "Refine IPO block labels so they directly map to system modules and evaluator metrics.",
		figures: []
	},
	{
		id: "ch1-sop",
		chapterId: "ch1",
		label: "Statement of the Problem",
		guide: "Use interrogative, researchable questions that match methods and results.",
		draft:
			"1. What are the current issues and constraints in recording, preserving, and promoting cultural heritage in Puerto Princesa City?\n2. Why is an integrated mobile and desktop framework needed to improve accessibility, security, and organization of heritage data?\n3. How can Posturang Kultura optimize data management for administrative users and improve awareness among locals and tourists?\n4. How effective is the developed system in terms of functionality, usability, reliability, and contribution to cultural preservation?",
		action: "Map each SOP item to exact Chapter 4 result tables/figures.",
		figures: []
	},
	{
		id: "ch1-hypothesis",
		chapterId: "ch1",
		label: "Hypothesis",
		guide: "State null or alternative hypothesis consistently with evaluation design.",
		draft:
			"Null Hypothesis (H0): There is no significant difference in usability, functionality, reliability, and efficiency of heritage data management before and after system implementation.",
		action: "Confirm if additional hypotheses are needed per specific objective.",
		figures: []
	},
	{
		id: "ch1-significance",
		chapterId: "ch1",
		label: "Significance of the Study",
		guide: "Identify beneficiaries and concrete value gained from the study.",
		draft:
			"The study benefits the City Tourism Office through centralized digital records, the community through cultural visibility, researchers through documented framework assets, and tourists through multilingual and QR-assisted access to verified heritage content.",
		action: "Expand into separate paragraphs per beneficiary group for clarity.",
		figures: []
	},
	{
		id: "ch1-scope",
		chapterId: "ch1",
		label: "Scope and Delimitations",
		guide: "Define coverage and boundaries, including constraints and exclusions.",
		draft:
			"Scope includes design, development, and testing of integrated mobile and desktop modules focused on Puerto Princesa data. Delimitations include non-inclusion of public web portal, AI recommendations, real-time GIS sync, and large-scale national interoperability in this phase.",
		action: "Align all delimitations with what is realistically testable in Chapter 4.",
		figures: []
	},
	{
		id: "ch1-definitions",
		chapterId: "ch1",
		label: "Definition of Terms",
		guide: "Operational, alphabetized, concise, and source-consistent definitions.",
		draft:
			"Accessibility, Authentic Cultural Data, Cultural Mapping, Digital Preservation, Multi-Language Support, QR Code Integration, System Usability, and Tourism Management Office are defined operationally in the context of platform use and governance.",
		action: "Finalize alphabetical ordering and remove placeholders from unfinished terms.",
		figures: []
	},
	{
		id: "ch2-rll",
		chapterId: "ch2",
		label: "Thematic Review of Related Literature",
		guide: "Paraphrase sources, organize by themes, keep citations recent and relevant.",
		draft:
			"The literature synthesis covers digital heritage mapping, long-term digital preservation, user-centered platform design, and governance/security requirements for cultural information systems. Sources collectively support the need for an LGU-managed platform that is usable, inclusive, and secure.",
		action: "Insert full APA in-text citations where needed and refine synthesis transitions.",
		figures: []
	},
	{
		id: "ch2-synthesis",
		chapterId: "ch2",
		label: "Synthesis",
		guide: "Conclude Chapter 2 by linking evidence directly to your proposed system.",
		draft:
			"Existing evidence indicates that digital cultural mapping is feasible, educationally valuable, and governance-dependent. This supports the design direction of Posturang Kultura as a practical, secure, and stakeholder-oriented framework.",
		action: "Add one synthesis paragraph per major objective to tighten Chapter 2 to Chapter 3 flow.",
		figures: []
	},
	{
		id: "ch3-design",
		chapterId: "ch3",
		label: "Research Design",
		guide: "Describe DDR + mixed methods with pragmatic alignment.",
		draft:
			"The study uses Design and Development Research with mixed methods. SDLC governs system construction while quantitative and qualitative evaluations assess user response and administrative viability.",
		action: "Normalize tense for final manuscript and ensure methods match each SOP item.",
		figures: []
	},
	{
		id: "ch3-locale-population",
		chapterId: "ch3",
		label: "Locale, Population, and Sampling",
		guide: "Present locale rationale, participant criteria, and detailed sampling procedure.",
		draft:
			"Locale is Puerto Princesa City in coordination with the City Tourism Office. Purposive sampling targets participants with system exposure and domain relevance, including admin staff, encoders, and users.",
		action: "Complete participant counts and criteria in a concise, reproducible format.",
		figures: []
	},
	{
		id: "ch3-instrumentation",
		chapterId: "ch3",
		label: "Research Instrumentation",
		guide: "Describe tools, forms, validation, and reliability details.",
		draft:
			"Current instrumentation details are partially complete and need explicit validation and reliability statements for all self-structured instruments.",
		action: "Finalize instrument table and include validation process.",
		figures: []
	},
	{
		id: "ch3-procedures-flowcharts",
		chapterId: "ch3",
		label: "Data Gathering Procedures and Flowcharts",
		guide: "Present procedure steps and place flowcharts near discussion points.",
		draft:
			"The procedures cover user and administrative workflows, from login and data management to public discovery. Flowcharts represent system sequence and decision pathways used during validation and pilot testing.",
		action: "Narrate each flowchart briefly and focus on branch decisions and control points.",
		figures: ["encoder", "admin", "tourist"]
	},
	{
		id: "ch3-dfd",
		chapterId: "ch3",
		label: "Data Flow Diagram",
		guide: "Explain entities, processes, data stores, and transfers in context-level flow.",
		draft:
			"The context-level DFD defines external entities and the main data exchanges to and from the platform, helping validate boundaries, handoff points, and data governance behavior.",
		action: "Ensure each data flow arrow is named and matches described processes.",
		figures: ["dfd"]
	},
	{
		id: "ch3-erd-usecase",
		chapterId: "ch3",
		label: "ERD and Use Case Diagram",
		guide: "Show data integrity model and actor-function mapping.",
		draft:
			"The ERD defines core entities and relationships for scalability and traceability. The use case diagram outlines role-based functions for tourists, encoders, and administrators.",
		action: "Review relationship directions and ensure use cases reflect implemented constraints.",
		figures: ["erd", "usecase"]
	},
	{
		id: "ch3-stats-ethics",
		chapterId: "ch3",
		label: "Statistical Treatment and Ethical Considerations",
		guide: "State quantitative treatment and ethical safeguards with legal basis.",
		draft:
			"Descriptive statistics include weighted means and percentage distribution. Ethical controls include informed consent, data privacy compliance, and respectful treatment of culturally sensitive data.",
		action: "Fix formatting artifacts and cite Data Privacy Act and relevant institutional policies.",
		figures: []
	},
	{
		id: "ch4-results",
		chapterId: "ch4",
		label: "Presentation and Analysis of Data",
		guide: "Present findings in sequence of SOP and interpret with supporting literature.",
		draft:
			"Draft Chapter 4 content can be filled here per SOP order: issue baseline, system rationale, optimization outcomes, and effectiveness metrics.",
		action: "Populate with actual evaluation outputs and direct interpretation per problem statement.",
		figures: []
	},
	{
		id: "ch4-figures-tables",
		chapterId: "ch4",
		label: "Tables and Figures Discussion",
		guide: "Highlight key values only; avoid overloading prose with raw numbers.",
		draft:
			"Use this section to attach brief highlights per table/figure and reference each item by number in the text.",
		action: "Place small visuals near discussion and move complex tables to appendices when needed.",
		figures: ["encoder", "admin", "tourist", "dfd", "erd", "usecase"]
	},
	{
		id: "ch5-summary",
		chapterId: "ch5",
		label: "Summary of Findings",
		guide: "Summarize whole study and present findings in SOP sequence.",
		draft:
			"Add concise narrative summary from introduction to final results, following the exact order of research problems.",
		action: "Keep to one to two pages with strong alignment to Chapter 4 outputs.",
		figures: []
	},
	{
		id: "ch5-conclusion",
		chapterId: "ch5",
		label: "Conclusion",
		guide: "Conclusions must directly correspond to findings and use present tense.",
		draft:
			"Draft conclusion statements here and map each one to a supporting finding.",
		action: "Fuse related conclusions and remove claims not backed by data.",
		figures: []
	},
	{
		id: "ch5-recommendations",
		chapterId: "ch5",
		label: "Recommendations",
		guide: "Recommendations must be practical, feasible, and tied to findings.",
		draft:
			"Add actionable recommendations for target groups and include a final recommendation for future studies.",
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
		return {
			...seed,
			guide: typeof saved.guide === "string" ? saved.guide : seed.guide,
			draft: typeof saved.draft === "string" ? saved.draft : seed.draft,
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
