import { Container } from "@/components/ui/Container";
import { emergencyNotice } from "@/content/site";

export function EmergencyNotice() {
  return (
    <aside className="border-y border-line bg-cream py-6" aria-label="Emergency notice">
      <Container>
        <p className="text-center text-sm leading-relaxed text-muted">{emergencyNotice}</p>
      </Container>
    </aside>
  );
}
