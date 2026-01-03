import NeuralTreeClient from "@/components/neural-tree/neural-tree-client";
import { topics } from "@/lib/mock-data";

export default function NeuralTreePage() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-4xl font-headline font-bold">Neural Tree</h1>
                <p className="text-muted-foreground">Visualize your knowledge graph and unlock your potential.</p>
            </div>
            <div className="relative w-full h-[600px] bg-card rounded-lg p-4 overflow-auto">
                <NeuralTreeClient initialTopics={topics} />
            </div>
        </div>
    );
}
