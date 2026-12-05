
from app.db.session import SessionLocal
from app.models import AgentType,Agent
from app.seeds.agent_types import AGENT_TYPES
from app.seeds.agents import AGENTS
from app.seeds.workflow_templates import seed_workflow_templates

def seed_agent_types():
    db = SessionLocal()

    try:
        for agent_type_data in AGENT_TYPES:
            existing = (
                db.query(AgentType)
                .filter(AgentType.role == agent_type_data["role"])
                .first()
            )

            if existing:
                for key, value in agent_type_data.items():
                    setattr(existing, key, value)

                print(f"Updated: {agent_type_data['name']}")

            else:
                agent_type = AgentType(**agent_type_data)
                db.add(agent_type)

                print(f"Created: {agent_type_data['name']}")

        db.commit()

    except Exception:
        db.rollback()
        raise

    finally:
        db.close()

def seed_agents():
    db = SessionLocal()

    try:
        for agent_data in AGENTS:
            existing = (
                db.query(Agent)
                .filter(Agent.name == agent_data["name"])
                .first()
            )

            if existing:
                print(f"Already exists: {agent_data['name']}")
                continue

            agent = Agent(**agent_data)
            db.add(agent)

            print(f"Created: {agent_data['name']}")

        db.commit()

    except Exception:
        db.rollback()
        raise

    finally:
        db.close()


if __name__ == "__main__":
    seed_agent_types()
    seed_agents()
    seed_workflow_templates()

