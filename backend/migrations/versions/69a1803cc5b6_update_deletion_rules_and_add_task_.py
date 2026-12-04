
"""update deletion rules and add task archive

Revision ID: 69a1803cc5b6
Revises: 7d06d9f21e7e
Create Date: 2026-12-04 09:01:02.718552
"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "69a1803cc5b6"
down_revision: Union[str, Sequence[str], None] = "7d06d9f21e7e"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # AgentAssignment foreign keys
    op.drop_constraint(
        "agent_assignments_agent_id_fkey",
        "agent_assignments",
        type_="foreignkey",
    )
    op.drop_constraint(
        "agent_assignments_task_id_fkey",
        "agent_assignments",
        type_="foreignkey",
    )

    op.create_foreign_key(
        "fk_agent_assignments_task_id_tasks",
        "agent_assignments",
        "tasks",
        ["task_id"],
        ["id"],
        ondelete="CASCADE",
    )
    op.create_foreign_key(
        "fk_agent_assignments_agent_id_agents",
        "agent_assignments",
        "agents",
        ["agent_id"],
        ["id"],
        ondelete="RESTRICT",
    )

    # Agent -> AgentType
    op.drop_constraint(
        "fk_agents_agent_type_id",
        "agents",
        type_="foreignkey",
    )
    op.create_foreign_key(
        "fk_agents_agent_type_id_agent_types",
        "agents",
        "agent_types",
        ["agent_type_id"],
        ["id"],
        ondelete="RESTRICT",
    )

    # Task archive timestamp
    op.add_column(
        "tasks",
        sa.Column(
            "archived_at",
            sa.DateTime(timezone=True),
            nullable=True,
        ),
    )

    # Task -> WorkflowTemplate
    op.drop_constraint(
        "tasks_workflow_template_id_fkey",
        "tasks",
        type_="foreignkey",
    )
    op.create_foreign_key(
        "fk_tasks_workflow_template_id_workflow_templates",
        "tasks",
        "workflow_templates",
        ["workflow_template_id"],
        ["id"],
        ondelete="SET NULL",
    )

    # WorkflowTemplateAssignment foreign keys
    op.drop_constraint(
        "workflow_template_assignments_agent_id_fkey",
        "workflow_template_assignments",
        type_="foreignkey",
    )
    op.drop_constraint(
        "workflow_template_assignments_workflow_id_fkey",
        "workflow_template_assignments",
        type_="foreignkey",
    )

    op.create_foreign_key(
        "fk_workflow_template_assignments_workflow_id_workflow_templates",
        "workflow_template_assignments",
        "workflow_templates",
        ["workflow_id"],
        ["id"],
        ondelete="CASCADE",
    )
    op.create_foreign_key(
        "fk_workflow_template_assignments_agent_id_agents",
        "workflow_template_assignments",
        "agents",
        ["agent_id"],
        ["id"],
        ondelete="RESTRICT",
    )


def downgrade() -> None:
    # WorkflowTemplateAssignment foreign keys
    op.drop_constraint(
        "fk_workflow_template_assignments_agent_id_agents",
        "workflow_template_assignments",
        type_="foreignkey",
    )
    op.drop_constraint(
        "fk_workflow_template_assignments_workflow_id_workflow_templates",
        "workflow_template_assignments",
        type_="foreignkey",
    )

    op.create_foreign_key(
        "workflow_template_assignments_workflow_id_fkey",
        "workflow_template_assignments",
        "workflow_templates",
        ["workflow_id"],
        ["id"],
    )
    op.create_foreign_key(
        "workflow_template_assignments_agent_id_fkey",
        "workflow_template_assignments",
        "agents",
        ["agent_id"],
        ["id"],
    )

    # Task -> WorkflowTemplate
    op.drop_constraint(
        "fk_tasks_workflow_template_id_workflow_templates",
        "tasks",
        type_="foreignkey",
    )
    op.create_foreign_key(
        "tasks_workflow_template_id_fkey",
        "tasks",
        "workflow_templates",
        ["workflow_template_id"],
        ["id"],
    )

    op.drop_column("tasks", "archived_at")

    # Agent -> AgentType
    op.drop_constraint(
        "fk_agents_agent_type_id_agent_types",
        "agents",
        type_="foreignkey",
    )
    op.create_foreign_key(
        "fk_agents_agent_type_id",
        "agents",
        "agent_types",
        ["agent_type_id"],
        ["id"],
    )

    # AgentAssignment foreign keys
    op.drop_constraint(
        "fk_agent_assignments_agent_id_agents",
        "agent_assignments",
        type_="foreignkey",
    )
    op.drop_constraint(
        "fk_agent_assignments_task_id_tasks",
        "agent_assignments",
        type_="foreignkey",
    )

    op.create_foreign_key(
        "agent_assignments_task_id_fkey",
        "agent_assignments",
        "tasks",
        ["task_id"],
        ["id"],
    )
    op.create_foreign_key(
        "agent_assignments_agent_id_fkey",
        "agent_assignments",
        "agents",
        ["agent_id"],
        ["id"],
    )
