
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import type { ReactNode } from "react";

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
    <div className="relative mx-auto flex h-[calc(100vh-8rem)] max-h-[700px] min-h-[580px] w-full max-w-[1400px] items-center overflow-hidden rounded-2xl border border-primary/20 bg-[#071B13]/65 shadow-2xl">
        
        <div className="absolute inset-0">
         <img
            src="/images/santa-welcome.png"
            alt="Santa Claus and Christmas tree"
            className="absolute bottom-0  top-10 right-0 h-full w-auto max-w-[52%] object-contain object-bottom"
          />
          <div className="absolute inset-y-0 left-0 z-[1] w-[65%] bg-gradient-to-r from-[#03140D]/95 via-[#03140D]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071B13]/50 via-transparent to-transparent" />
        </div>

     
     <div className="relative z-10 max-w-lg px-10 py-10 lg:px-14 ">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#D9AD55]">
            Welcome to
          </p>

          <h1 className="text-5xl font-bold leading-[1.05] text-[#F5E8C9] sm:text-6xl">
            Santa's
            <br />
            Workshop
          </h1>

          <p className="mt-7 max-w-md text-base leading-7 text-white/75">
            Where intelligent agents work together to make the magic happen.
            Build workflows, manage your crew, and watch your AI workers bring
            every task to life.
          </p>

        <div className="mt-7 space-y-4">
            <Feature
              icon={
                 <img
                src="/images/icons/workshop-operation.png"
                alt=""
                className="h-10 w-10 object-contain"
              />
              }
              title="Build Workflows"
              description="Design and run multi-agent workflows."
            />

            <Feature
               icon={
                 <img
                src="/images/crew-icon.png"
                alt=""
                className="h-10 w-10 object-contain"
              />
              }
              title="Manage Your Crew"
              description="Create and customize your AI workers."
            />

            <Feature
                icon={
                 <img
                src="/images/tasks-icon.png"
                alt=""
                className="h-10 w-10 object-contain"
              />
              }
              title="Track Progress"
              description="Monitor tasks and results in real time."
            />
          </div>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="hover:cursor-pointer mt-9 inline-flex items-center gap-3 rounded-xl bg-[#D9AD55] px-7 py-3.5 font-semibold text-[#172319] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#E9C477]"
          >
            <img
                src="/images/icons/start-production.png"
                alt=""
                className="h-10 w-10 object-contain"
              />
            Enter the Workshop
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D9AD55]/20 bg-[#D9AD55]/10 text-xl text-[#E9C477]">
        {icon}
      </div>

      <div>
        <h3 className="font-semibold text-[#F5E8C9]">{title}</h3>
        <p className="mt-1 text-sm text-white/55">{description}</p>
      </div>
    </div>
  );
}
