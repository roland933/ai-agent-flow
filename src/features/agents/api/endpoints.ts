export const agentEndpoints = {
  all: "/agents/",
  byId: (id: number) => `/agents/${id}`,
  create: "/agents/",
  update: (id: number) => `/agents/${id}`,
    delete: (id: number) => `/agents/${id}`,
};