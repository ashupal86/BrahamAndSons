import type { Metadata } from "next";
import { ProjectList } from "@/components/project-list";
import { routeMetadata } from "@/lib/seo/metadata";
export async function generateMetadata(): Promise<Metadata> { return routeMetadata({ title: "Work", description: "Explore architecture and interior projects by Braham & Sons.", path: "/work" }); }
export default function WorkPage() { return <main id="main"><h1>Our work</h1><ProjectList /></main>; }
