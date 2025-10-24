export interface OpenSourceContribution {
  project: string;
  description: string;
  repoUrl: string;
  owner: string;
  repo: string;
}

export const contributions: OpenSourceContribution[] = [
  {
    project: "docker/cagent",
    description: "Contributed multiple features and improvements including model override flags and robots.txt compliance for the fetch tool.",
    repoUrl: "https://github.com/docker/cagent",
    owner: "docker",
    repo: "cagent",
  },
  {
    project: "mcpjungle/MCPJungle",
    description: "Enhanced CLI and server functionalities including database renaming, version display, and improved backward compatibility.",
    repoUrl: "https://github.com/mcpjungle/MCPJungle",
    owner: "mcpjungle",
    repo: "MCPJungle",
  },
  {
    project: "stacklok/toolhive",
    description: "Fixed Kubernetes operator issues, implemented OpenTelemetry trace propagation, and improved proxy handling.",
    repoUrl: "https://github.com/stacklok/toolhive",
    owner: "stacklok",
    repo: "toolhive",
  },
  {
    project: "SubstantialCattle5/Sietch",
    description: "Centralized passphrase validation system, enforcing strong password policies and improving overall security.",
    repoUrl: "https://github.com/SubstantialCattle5/Sietch",
    owner: "SubstantialCattle5",
    repo: "Sietch",
  },
];
