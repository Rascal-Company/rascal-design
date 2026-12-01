type Metric = "hex" | "shade" | "textPx" | "rawButton" | "inlineStyle" | "gradient" | "glass";
type Counts = Record<Metric, number>;
declare const METRICS: Metric[];
declare function countSource(source: string): Counts;
type Options = {
    root?: string;
    src?: string[];
    exclude?: string[];
    baseline?: string;
};
type FileReport = {
    file: string;
    counts: Counts;
};
declare function analyzeDesignSystem(options?: Options): {
    totals: Counts;
    files: FileReport[];
};
declare function readBaseline(options?: Options): Counts;
declare function main(argv?: string[]): number;

export { type Counts, type FileReport, METRICS, type Metric, type Options, analyzeDesignSystem, countSource, main, readBaseline };
