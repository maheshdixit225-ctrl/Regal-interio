import Consultation from "@/components/Consultation";
import FloorLine from "@/components/FloorLine";
import Hero from "@/components/Hero";
import MaterialsTable from "@/components/MaterialsTable";
import Process from "@/components/Process";
import Questions from "@/components/Questions";
import SelectedProjects from "@/components/SelectedProjects";
import Statement from "@/components/Statement";
import TwoRooms from "@/components/TwoRooms";
import { projects } from "@/content/projects";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TwoRooms />
      <Statement />
      <MaterialsTable />
      <SelectedProjects />
      <FloorLine from={projects.length ? "bg-cream" : "bg-plaster"} />
      <Process />
      <Questions />
      <Consultation />
    </>
  );
}
