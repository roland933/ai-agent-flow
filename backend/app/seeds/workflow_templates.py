
from app.db.session import SessionLocal
from app.models import Agent, WorkflowTemplate, WorkflowTemplateAssignment


WORKFLOW_TEMPLATES = [
    {
        "name": "Wishlist Processing",
        "description": "Analyzes, organizes and validates a user-provided wishlist using a multi-agent workflow.",
        "task_title": "Process a Wishlist",
        "task_description": (
            "Analyze and organize the provided wishlist. "
            "Identify individual wishes, categorize related items, "
            "preserve the user's original intentions and identify "
            "ambiguous or incomplete information. Finally, verify "
            "that the organized wishlist accurately represents "
            "the original input."
        ),
        "output_name": "Organized Wishlist",
        "output_description": (
            "A structured and categorized wishlist containing "
            "the identified wishes, preferences, priorities, "
            "and any ambiguous or incomplete information."
        ),
        "output_format": "markdown",
        "assignments": [
            {
                "agent_name": "Jingle",
                "instructions": (
                    "Analyze the user's original wishlist. "
                    "Identify individual wishes, categorize them, "
                    "recognize explicit preferences and priorities, "
                    "and identify ambiguous or incomplete information. "
                    "Preserve the original meaning of every wish. "
                    "Do not create gift recommendations or product selections."
                ),
                "sequence": 1,
            },
            {
                "agent_name": "Holly",
                "instructions": (
                    "Organize the wishlist based on the analysis "
                    "provided by Jingle. Group related wishes into "
                    "meaningful categories, preserve all original "
                    "wishes and their details, and create a clear, "
                    "structured and readable final wishlist. "
                    "Do not invent missing information or create "
                    "gift recommendations."
                ),
                "sequence": 2,
            },
            {
                "agent_name": "Frosty",
                "instructions": (
                    "Inspect the final wishlist created by Holly. "
                    "Compare it against the original user input "
                    "and Jingle's analysis. Verify completeness, "
                    "accuracy, preservation of original meaning, "
                    "categorization and unsupported information. "
                    "Identify omissions, inconsistencies and "
                    "potential hallucinations. Do not rewrite "
                    "or modify the wishlist. Provide a structured "
                    "quality inspection report and final verdict."
                ),
                "sequence": 3,
            },
        ],
    }
]


def seed_workflow_templates():
    db = SessionLocal()

    try:
        for template_data in WORKFLOW_TEMPLATES:
            template = (
                db.query(WorkflowTemplate)
                .filter(
                    WorkflowTemplate.name == template_data["name"]
                )
                .first()
            )

            if template is None:
                template = WorkflowTemplate(
                    name=template_data["name"]
                )
                db.add(template)

            template.name = template_data["name"]
            template.description = template_data["description"]
            template.task_title = template_data["task_title"]
            template.task_description = template_data["task_description"]
            template.output_name = template_data["output_name"]
            template.output_description = template_data["output_description"]
            template.output_format = template_data["output_format"]

            template.assignments.clear()

            for assignment_data in template_data["assignments"]:
                agent = (
                    db.query(Agent)
                    .filter(
                        Agent.name == assignment_data["agent_name"]
                    )
                    .first()
                )

                if agent is None:
                    raise ValueError(
                        f"Agent not found: {assignment_data['agent_name']}"
                    )

                assignment = WorkflowTemplateAssignment(
                    agent_id=agent.id,
                    instructions=assignment_data["instructions"],
                    sequence=assignment_data["sequence"],
                )

                template.assignments.append(assignment)

            print(f"Created/Updated: {template_data['name']}")

        db.commit()

    except Exception:
        db.rollback()
        raise

    finally:
        db.close()


if __name__ == "__main__":
    seed_workflow_templates()
