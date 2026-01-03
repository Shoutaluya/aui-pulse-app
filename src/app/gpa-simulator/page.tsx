import GpaSimulator from "@/components/gpa/gpa-simulator";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function GpaSimulatorPage() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-4xl font-headline font-bold">The Fortune Teller</h1>
                <p className="text-muted-foreground">Adjust your grades to simulate your final GPA.</p>
            </div>
            <GpaSimulator />
        </div>
    );
}
