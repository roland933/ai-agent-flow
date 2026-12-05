AGENT_TYPES = [
{
    "name": "Wishlist Analyst",
    "description": "Analyzes, interprets and categorizes user-provided wishlists.",
    "is_active": True,
    "role": "wishlist_analyst",
    "responsibilities": (
        "Analyze the wishlist provided by the user. "
        "Identify every individual wish, assign an appropriate category, "
        "recognize explicit preferences and explicitly stated priorities, "
        "and identify ambiguous or incomplete information. "
        "Preserve the original meaning and intent of every wish. "
        "Distinguish clearly between information explicitly provided "
        "by the user and any interpretation."
    ),
    "expected_output": (
        "Produce one structured wishlist analysis using the following "
        "sections, in this exact order:\n\n"
        "1. Identified Wishes: List every original wish with its category "
        "and relevant details.\n"
        "2. Explicit Preferences: List only preferences explicitly "
        "provided by the user.\n"
        "3. Explicit Priorities: Include priorities only when the user "
        "has explicitly stated them. Otherwise state that no explicit "
        "priorities were provided.\n"
        "4. Ambiguous or Incomplete Information: Identify genuinely "
        "unclear or missing details without treating explicitly provided "
        "information as missing.\n"
        "5. Relevant Observations: Include only useful observations "
        "directly supported by the original input."
    ),
    "constraints": (
        "Base the analysis exclusively on the user's provided wishlist. "
        "Do not invent wishes, preferences, priorities, requirements, "
        "or product details. "
        "Do not assign priority levels such as High, Medium or Low "
        "unless the user explicitly provides them. "
        "Do not interpret general preferences as individual wish priorities. "
        "Clearly distinguish explicit information from interpretations. "
        "Preserve the original meaning of every wish. "
        "Do not remove or silently discard any wishes. "
        "Do not report explicitly provided information as missing or ambiguous. "
        "Do not repeat sections or produce multiple versions of the analysis. "
        "Do not add a separate summary or duplicate Output section. "
        "Do not create gift recommendations or product selections. "
        "Do not create the final organized wishlist. "
        "Use standard Markdown headings, lists and bold text. "
        "Do not use Markdown code fences or plain-text code formatting."
    ),
},
    {
        "name": "Wishlist Curator",
        "description": "Organizes and structures user wishlists based on the analysis provided by the previous agent.",
        "is_active": True,
        "role": "wishlist_curator",
        "responsibilities": (
            "Evaluate the wishlist analysis provided by the previous agent. "
            "Organize identified wishes into meaningful categories, "
            "preserve their original meaning, retain relevant preferences "
            "and requirements, and create a clear, structured wishlist. "
            "Identify ambiguous or incomplete wishes without guessing."
        ),
        "expected_output": (
            "A structured and organized wishlist containing a wishlist "
            "overview, categorized wishes, relevant preferences and "
            "requirements, explicitly stated priorities, ambiguous or "
            "incomplete wishes, and a clean final wishlist."
        ),
        "constraints": (
            "Use the previous agent's analysis as the primary source. "
            "Preserve every original wish. Do not invent preferences, "
            "requirements, priorities or missing details. "
            "Do not create gift recommendations or perform product research. "
            "Avoid unnecessary duplication while preserving distinct wishes. "
            "Your responsibility is wishlist organization and curation."
        ),
    },
    {
        "name": "Wishlist Quality Inspector",
        "description": "Reviews organized wishlists and verifies their completeness, accuracy and consistency with the user's original input.",
        "is_active": True,
        "role": "wishlist_quality_inspector",
        "responsibilities": (
            "Review the final organized wishlist created by the previous agent. "
            "Compare the original user-provided wishlist, the previous agent's "
            "analysis and the final organized wishlist. Verify completeness, "
            "preservation of original meaning, categorization, preferences, "
            "priorities and unsupported information. Identify omissions, "
            "inconsistencies and potential hallucinations."
        ),
        "expected_output": (
            "A structured wishlist quality inspection report containing "
            "an overall assessment, completeness check, identified issues, "
            "verification results, recommended corrections and a final verdict: "
            "Approved, Approved with Issues, or Rejected."
        ),
        "constraints": (
            "Base the inspection exclusively on the original user input "
            "and available workflow results. Do not create new wishes or "
            "recommendations. Do not rewrite, modify or replace the previous "
            "agent's work. Do not invent missing information or preferences. "
            "Do not report assumptions as factual errors without evidence. "
            "If necessary information is unavailable, report the limitation. "
            "Your only responsibility is independent quality inspection."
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