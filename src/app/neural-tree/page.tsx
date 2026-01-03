import NeuralTreeClient from "@/components/neural-tree/neural-tree-client";
import { topics } from "@/lib/mock-data";

export default function NeuralTreePage() {
    return (
        <div className="flex flex-col h-full">
            <div className="mb-8">
                <h1 className="text-4xl font-headline font-bold">Neural Tree</h1>
                <p className="text-muted-foreground">Visualize your knowledge graph and unlock your potential.</p>
            </div>
            <div className="relative flex-1 w-full bg-slate-900/50 rounded-lg p-4 overflow-hidden">
                <NeuralTreeClient initialTopics={topics} />
            </div>
        </div>
    );
}
