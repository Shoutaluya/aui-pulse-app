import { topics } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Check, BookOpen } from "lucide-react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { useEnergy } from "@/hooks/use-energy";

const MarkAsCompleteButton = () => {
    // This is a placeholder for the logic to mark a topic as complete.
    // In a real app, this would involve updating the state.
    // For now, we just link back to the neural tree.
    return (
        <Link href="/neural-tree">
            <Button size="lg">
                <Check className="mr-2 h-5 w-5" /> Mark as Complete
            </Button>
        </Link>
    )
}

export default function ReaderPage({ params }: { params: { slug: string } }) {
    const topic = topics.find(t => t.id === params.slug);

    if (!topic) {
        return notFound();
    }
    
    return (
        <div className="max-w-3xl mx-auto">
            <header className="mb-12 text-center">
                <p className="text-primary font-semibold">Reader View</p>
                <h1 className="mt-2 text-4xl font-extrabold tracking-tight font-headline sm:text-5xl">{topic.title}</h1>
                <p className="mt-6 text-xl text-muted-foreground">{topic.description}</p>
            </header>

            <article className="prose prose-invert prose-lg max-w-none">
                <h2>Introduction to {topic.title}</h2>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi. Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam nisl sit amet erat.
                </p>
                <p>
                    Duis semper. Duis arcu massa, scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue. Ut in risus volutpat libero pharetra tempor. Cras vestibulum bibendum augue. Praesent egestas leo in pede. Praesent blandit odio eu enim. Pellentesque sed dui ut augue blandit sodales. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Aliquam nibh.
                </p>
                
                <h3>Core Concepts</h3>
                <ul>
                    <li>Concept Alpha: The beginning of all things.</li>
                    <li>Concept Beta: The application in modern systems.</li>
                    <li>Concept Gamma: The future implications and research directions.</li>
                </ul>

                 <p>
                    Mauris ac leo. Aliquam erat volutpat. Nam dui mi, tincidunt quis, accumsan porttitor, facilisis luctus, metus. Phasellus ultrices nulla quis nibh. Quisque a lectus. Donec consectetuer ligula vulputate sem tristique cursus. Nam nulla quam, gravida non, commodo a, sodales sit amet, nisi.
                </p>
            </article>

            <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
                <Link href="/neural-tree">
                     <Button size="lg" variant="outline">
                        <BookOpen className="mr-2 h-5 w-5" /> Back to Neural Tree
                    </Button>
                </Link>
                <MarkAsCompleteButton />
            </div>
        </div>
    );
}
