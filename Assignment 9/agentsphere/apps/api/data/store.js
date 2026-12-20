
const store = {
  organizations: [
    {
      id: "org-001",
      name: "Demo Organization",
      plan: "Free",
      status: "Active",
      createdAt: new Date().toISOString()
    }
  ],

  agents: [],

  prompts: [],

  tools: [],

  knowledgeSources: [],

  executions: [],

  approvals: [],

  usage: []
};

module.exports = store;
