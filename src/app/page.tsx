import { profile, experiences, skills } from "@/data/resume";
import Header from "@/components/Header";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <Header profile={profile} />
      <main>
        <About profile={profile} />
        <Experience experiences={experiences} />
        <Skills skills={skills} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}
