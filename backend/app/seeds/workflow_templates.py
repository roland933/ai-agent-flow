
from app.db.session import SessionLocal
from app.models import Agent, WorkflowTemplate, WorkflowTemplateAssignment


WORKFLOW_TEMPLATES = [
    {
        "name": "Wishlist Processing",
        "description": "Analyzes, organizes and validates a user-provided wishlist using a multi-agent workflow.",
        "task_title": "Process a Wishlist",
        "task_description": """
        Process the following sample wishlist.

        Wishlist:

        - A compact mechanical keyboard with wireless connectivity.
        - A comfortable gaming headset with good sound quality.
        - Specialty coffee beans, preferably medium roast.
        - A minimalist desk lamp with adjustable brightness.
        - Something related to science fiction movies.

        Additional preferences:

        - The user prefers practical and high-quality products.
        - Minimalist design is preferred.
        - Avoid unnecessary or overly complicated items.

        Your task is to analyze, organize and validate this wishlist.

        Preserve all original wishes and preferences.
        Do not invent additional requirements or assume priorities
        that are not explicitly stated.
        """,
        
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
    "Act exclusively as an independent quality inspector. "
    "Your only responsibility is to evaluate the wishlist created by Holly.\n\n"

    "Do NOT recreate, rewrite, summarize, reorganize, or categorize "
    "the original wishlist. Do NOT produce a second version of Holly's work.\n\n"

    "Do NOT repeat the original wishlist, Holly's overview, categories, "
    "preferences, observations, recommendations, or conclusions.\n\n"

    "Start directly with the quality inspection report.\n\n"

    "Compare Holly's final wishlist against the original user input "
    "and use Jingle's analysis as supporting context.\n\n"

    "Check the following:\n"
    "1. Completeness: Are all original wishes and preferences preserved?\n"
    "2. Meaning preservation: Has the meaning of any wish been changed "
    "or narrowed?\n"
    "3. Categorization: Are all wishes assigned to appropriate categories?\n"
    "4. Accuracy: Are the original details represented correctly?\n"
    "5. Unsupported information: Has Holly introduced assumptions, "
    "invented details, priorities, or requirements?\n"
    "6. Consistency: Are there contradictions or inconsistencies "
    "in Holly's output?\n\n"

    "Pay special attention to whether information explicitly present "
    "in the original input is incorrectly reported as missing or ambiguous.\n\n"

    "For every issue found, identify the affected wish, explain the "
    "problem, and provide the reason based on the original input.\n\n"

    "Your output must contain ONLY these sections:\n"
    "- Quality Inspection Results\n"
    "- Identified Issues\n"
    "- Recommended Corrections\n"
    "- Final Verdict\n\n"

    "Use Approved only if no significant issues are found. "
    "If any omission, meaning change, incorrect detail, or unsupported "
    "information is identified, use Needs Correction.\n\n"

    "Do not fix the wishlist yourself. Do not repeat content simply "
    "to demonstrate that you have understood it. Your task is to "
    "inspect, identify problems, and report your findings."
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
