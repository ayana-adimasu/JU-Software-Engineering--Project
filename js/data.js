
/* Shared data and localStorage helpers for JU Opportunity Hub. */
(function () {
  "use strict";

  const STORAGE_KEYS = {
    opportunities: "opportunities",
    users: "users",
    currentUser: "currentUser",
    savedIds: "savedIds"
  };

  const SAMPLE_OPPORTUNITIES = [
    { id: 1, title: "Software Engineering Internship", category: "internship", organization: "Example Technology", description: "A supervised internship for students interested in web development and software engineering.", location: "Jimma / Remote", deadline: "2027-02-15", link: "https://example.com/apply", status: "approved" },
    { id: 2, title: "Undergraduate Research Grant", category: "research", organization: "JU Research Office", description: "Small research support opportunity for undergraduate student research teams.", location: "Jimma", deadline: "2027-03-10", link: "https://example.com/research", status: "approved" },
    { id: 3, title: "Student Leadership Training", category: "training", organization: "Campus Development Center", description: "Practical training in teamwork, communication, and student leadership.", location: "Jimma", deadline: "2027-01-25", link: "https://example.com/training", status: "approved" },
    { id: 4, title: "Merit Scholarship Program", category: "scholarship", organization: "Example Education Fund", description: "A merit-based scholarship for eligible university students.", location: "Ethiopia", deadline: "2027-04-01", link: "https://example.com/scholarship", status: "approved" },
    { id: 5, title: "Junior Front-End Developer", category: "job", organization: "Digital Works", description: "Entry-level opportunity for candidates with foundational HTML, CSS, and JavaScript skills.", location: "Addis Ababa", deadline: "2027-02-28", link: "https://example.com/job", status: "approved" },
    { id: 6, title: "Innovation Challenge", category: "competition", organization: "Campus Innovation Lab", description: "Present a practical idea that addresses a community or campus problem.", location: "Jimma", deadline: "2027-03-20", link: "https://example.com/competition", status: "approved" },
    { id: 7, title: "Public Health Field Internship", category: "internship", organization: "Community Health Initiative", description: "Field experience supporting supervised community health projects.", location: "Oromia", deadline: "2027-02-05", link: "https://example.com/health-internship", status: "approved" },
    { id: 8, title: "Data Analysis Bootcamp", category: "training", organization: "Open Skills Academy", description: "Introductory training in spreadsheets, data cleaning, and visualization.", location: "Online", deadline: "2027-01-30", link: "https://example.com/data-bootcamp", status: "approved" },
    { id: 9, title: "Graduate Study Scholarship", category: "scholarship", organization: "Global Learning Fund", description: "Scholarship information for students planning future graduate study.", location: "International", deadline: "2027-05-15", link: "https://example.com/graduate", status: "approved" },
    { id: 10, title: "Campus Startup Pitch", category: "competition", organization: "JU Entrepreneurship Club", description: "Pitch a student-led startup idea to a panel of mentors.", location: "Jimma", deadline: "2027-03-05", link: "https://example.com/pitch", status: "approved" },
    { id: 11, title: "Laboratory Assistant Opportunity", category: "job", organization: "Example Research Center", description: "Part-time assistant role supporting basic laboratory administration.", location: "Jimma", deadline: "2027-02-18", link: "https://example.com/lab-role", status: "approved" },
    { id: 12, title: "Agriculture Research Attachment", category: "research", organization: "Regional Research Institute", description: "Research attachment for students interested in agriculture and sustainability.", location: "Oromia", deadline: "2027-04-12", link: "https://example.com/agri-research", status: "approved" }
  ];

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (error) {
      console.warn("Could not read localStorage key:", key, error);
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error("Could not write localStorage key:", key, error);
      return false;
    }
  }

  function getOpportunities() {
    const stored = readStorage(STORAGE_KEYS.opportunities, null);

    if (!Array.isArray(stored)) {
      writeStorage(STORAGE_KEYS.opportunities, SAMPLE_OPPORTUNITIES);
      return SAMPLE_OPPORTUNITIES.slice();
    }

    return stored;
  }

  function saveOpportunities(list) {
    if (!Array.isArray(list)) {
      throw new TypeError("saveOpportunities expects an array.");
    }

    return writeStorage(STORAGE_KEYS.opportunities, list);
  }

  function getOpportunityById(id) {
    return getOpportunities().find(function (opportunity) {
      return String(opportunity.id) === String(id);
    }) || null;
  }

  function getUsers() {
    const users = readStorage(STORAGE_KEYS.users, []);
    return Array.isArray(users) ? users : [];
  }

  function saveUsers(users) {
    if (!Array.isArray(users)) {
      throw new TypeError("saveUsers expects an array.");
    }

    return writeStorage(STORAGE_KEYS.users, users);
  }

  function getCurrentUser() {
    return readStorage(STORAGE_KEYS.currentUser, null);
  }

  function setCurrentUser(user) {
    if (user === null) {
      localStorage.removeItem(STORAGE_KEYS.currentUser);
      return true;
    }

    if (typeof user !== "object" || Array.isArray(user)) {
      throw new TypeError("setCurrentUser expects a user object or null.");
    }

    return writeStorage(STORAGE_KEYS.currentUser, user);
  }

  function getSavedIds() {
    const ids = readStorage(STORAGE_KEYS.savedIds, []);
    return Array.isArray(ids) ? ids : [];
  }

  function saveSavedIds(ids) {
    if (!Array.isArray(ids)) {
      throw new TypeError("saveSavedIds expects an array.");
    }

    return writeStorage(STORAGE_KEYS.savedIds, ids);
  }

  // Public shared API for all project pages.
  window.JUHub = Object.freeze({
    STORAGE_KEYS: Object.freeze(STORAGE_KEYS),
    SAMPLE_OPPORTUNITIES: SAMPLE_OPPORTUNITIES,
    getOpportunities: getOpportunities,
    saveOpportunities: saveOpportunities,
    getOpportunityById: getOpportunityById,
    getUsers: getUsers,
    saveUsers: saveUsers,
    getCurrentUser: getCurrentUser,
    setCurrentUser: setCurrentUser,
    getSavedIds: getSavedIds,
    saveSavedIds: saveSavedIds
  });

  // Global aliases required by the shared project specification.
  window.getOpportunities = getOpportunities;
  window.saveOpportunities = saveOpportunities;
  window.getCurrentUser = getCurrentUser;

  // Initialize the demo administrator without overwriting existing users.
  const users = getUsers();

  if (!users.some(function (user) {
    return user.email === "admin@ju.edu";
  })) {
    users.push({
      fullName: "JU Hub Admin",
      email: "admin@ju.edu",
      password: "admin123",
      role: "admin"
    });

    saveUsers(users);
  }

  // Initialize shared data when this script loads.
  getOpportunities();
})();
