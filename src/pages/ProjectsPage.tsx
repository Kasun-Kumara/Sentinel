import { useState,useEffect } from "react";

import type {
  FormEvent,
} from "react";

import {
  FolderKanban,
  Plus,
  Trash2
} from "lucide-react";

import PageHeader from "../components/shared/PageHeader";

import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Card from "../components/ui/Card";
import TextField from "../components/ui/TextField";

// Project data structure
type Project = {
  id: number;
  name: string;
  description: string;
};



// Reusable project card
function ProjectCard({
  project:project,
  onDelete
}: {
  project: Project;
  onDelete: (id: number) => void;
}) {

  return (
    <Card className="project-card">

      <div className="project-card-header">

        <div className="project-icon">
          <FolderKanban size={20} />
        </div>

        <Badge variant="success">
          Active
        </Badge>

      </div>

      <h3>{project.name}</h3>

      <p>{project.description || "No description provided."}</p>

      <div className="project-card-footer">
        <span>Governance Project</span>
        <Button
          variant="danger"
          size="sm"
          onClick={() => onDelete(project.id)}
        >
          <Trash2 size={14} />
          Delete
        </Button>

        <span>#{project.id}</span>
      </div>


    </Card>
  );
}

function ProjectsPage() {

  // Stores all currently created projects
  const STORAGE_KEY = "sentinel.projects";

    const [projects, setProjects] = useState<Project[]>(() => {

    try {
        const savedProjects = localStorage.getItem(STORAGE_KEY);

        if (!savedProjects) {
        return [];
        }

        const parsed: unknown = JSON.parse(savedProjects);

        return Array.isArray(parsed)
        ? parsed as Project[]
        : [];

    } catch {
        return [];
    }

    });
    useEffect(() => {

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(projects)
  );

}, [projects]);

  // Stores the input values
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");

  // Stores validation errors
  const [error, setError] = useState("");

  // Runs when the form is submitted
  function handleCreateProject(
    event: FormEvent<HTMLFormElement>
  ) {

    event.preventDefault();

    const cleanName = projectName.trim();

    if (!cleanName) {
      setError("Please enter a project name.");
      return;
    }

    const newProject: Project = {
      id: Date.now(),
      name: cleanName,
      description: projectDescription.trim(),
    };

    // Add new project to the existing list
    setProjects((previousProjects) => [
      ...previousProjects,
      newProject,
    ]);

    // Reset the form
    setProjectName("");
    setProjectDescription("");
    setError("");
  }
  function handleDeleteProject(projectId: number) {
//uncommment this if you want an alert to confirm deletion of a project
//   const confirmed = window.confirm(
//     "Are you sure you want to delete this project?"
//   );

//   if (!confirmed) {
//     return;
//   }

  setProjects((previousProjects) =>
    previousProjects.filter(
      (project) => project.id !== projectId
    )
  );

}

  return (
    <div className="projects-page">

      <PageHeader
        eyebrow="WORKSPACE"
        title="Projects"
        description="Create and manage your AI governance projects."
        action={
          <Badge variant="info">
            {projects.length} Projects
          </Badge>
        }
      />

      {/* Project creation form */}

      <Card className="project-form-card">

        <div className="project-form-heading">

          <div>
            <h3>Create a project</h3>
            <p>
              Add a new project to your governance workspace.
            </p>
          </div>

          <div className="project-icon">
            <Plus size={20} />
          </div>

        </div>

        <form
          className="project-form"
          onSubmit={handleCreateProject}
        >

          <TextField
            label="Project Name"
            placeholder="Example: Customer Support Agent"
            value={projectName}
            onChange={(event) => {
              setProjectName(event.target.value);
              setError("");
            }}
            error={error || undefined}
          />

          <TextField
            label="Project Description"
            placeholder="Describe what this project does..."
            value={projectDescription}
            onChange={(event) => {
              setProjectDescription(event.target.value);
            }}
          />

          <div className="project-form-actions">

            <Button type="submit">
              <Plus size={16} />
              Create Project
            </Button>

          </div>

        </form>

      </Card>

      {/* Existing projects */}

      <section className="projects-list-section">

        <div className="section-header">
          <div>
            <h3>Your Projects</h3>
            <p>Governance projects in this workspace.</p>
          </div>
        </div>

        {projects.length === 0 ? (

          <Card className="projects-empty-state">

            <div className="project-icon">
              <FolderKanban size={22} />
            </div>

            <h3>No projects yet</h3>

            <p>
              Create your first governance project using the form above.
            </p>

          </Card>

        ) : (

          <div className="projects-grid">

            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onDelete={handleDeleteProject}
              />
            ))}

          </div>

        )}

      </section>

    </div>
  );
}

export default ProjectsPage; 