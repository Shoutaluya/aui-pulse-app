import TimetableGrid from "@/components/timetable/timetable-grid";

export default function TimetablePage() {
    return (
        <div>
            <div className="mb-8">
                <h1 className="text-4xl font-headline font-bold">Interactive Timetable</h1>
                <p className="text-muted-foreground">Your week at a glance. Tap a block for details.</p>
            </div>
            <TimetableGrid />
        </div>
    );
}
