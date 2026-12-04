import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: (
          <CircleCheckIcon className="size-4" />
        ),
        info: (
          <InfoIcon className="size-4" />
        ),
        warning: (
          <TriangleAlertIcon className="size-4" />
        ),
        error: (
          <OctagonXIcon className="size-4" />
        ),
        loading: (
          <Loader2Icon className="size-4 animate-spin" />
        ),
      }}
    style={
  {
    "--normal-bg": "#173D32",
    "--normal-text": "#F4F0E5",
    "--normal-border": "#315C49",
    "--border-radius": "var(--radius)",
    "--success-bg": "#173D32",
    "--success-text": "#F4F0E5",
    "--success-border": "#477A5B",
    "--error-bg": "#4A2929",
    "--error-text": "#FCE8E6",
    "--error-border": "#854B45",
    "--warning-bg": "#493B22",
    "--warning-text": "#F9EBCB",
    "--warning-border": "#806536",
    "--info-bg": "#263D46",
    "--info-text": "#E5F0F2",
    "--info-border": "#45636B",
  } as React.CSSProperties
}
toastOptions={{
  classNames: {
    toast: "cn-toast",
    title: "font-medium",
    description: "text-[#D5E2D9]",
  },
}}
      {...props}
    />
  )
}

export { Toaster }
