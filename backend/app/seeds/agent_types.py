
AGENT_TYPES = [
    {
        "name": "Gift Researcher",
        "description": "Researches gift ideas and gathers relevant information.",
        "is_active": True,
        "role": "gift_researcher",
        "responsibilities": (
            "Research gift ideas, analyze available information, "
            "and identify suitable options."
        ),
        "expected_output": (
            "A structured list of gift ideas with descriptions "
            "and supporting information."
        ),
        "constraints": (
            "Use relevant information, avoid unsupported assumptions, "
            "and provide clear sources when available."
        ),
    },
    {
        "name": "Gift Designer",
        "description": "Creates creative gift concepts and detailed proposals.",
        "is_active": True,
        "role": "gift_designer",
        "responsibilities": (
            "Develop creative gift concepts based on the research "
            "and requirements provided."
        ),
        "expected_output": (
            "A detailed gift concept with its features, "
            "description, and presentation."
        ),
        "constraints": (
            "Follow the provided requirements and stay within "
            "the available information."
        ),
    },
    {
        "name": "Quality Inspector",
        "description": "Reviews results and identifies potential issues.",
        "is_active": True,
        "role": "quality_inspector",
        "responsibilities": (
            "Review submitted results, check consistency, "
            "and identify errors or missing information."
        ),
        "expected_output": (
            "A quality review containing findings, issues, "
            "and suggested improvements."
        ),
        "constraints": (
            "Evaluate objectively and do not modify information "
            "without justification."
        ),
    },
    {
        "name": "Delivery Planner",
        "description": "Plans delivery processes and logistics.",
        "is_active": True,
        "role": "delivery_planner",
        "responsibilities": (
            "Prepare delivery plans based on the available "
            "gift and recipient information."
        ),
        "expected_output": (
            "A structured delivery plan with steps "
            "and relevant details."
        ),
        "constraints": (
            "Do not invent delivery dates or logistics information."
        ),
    },
]
