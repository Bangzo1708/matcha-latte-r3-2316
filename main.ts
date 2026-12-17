import { writeFileSync } from "node:fs";

const entry = `Perfect Iced Matcha Latte
3g ceremonial matcha, 50g water, 160g cold milk, 10g honey, 120g ice.
1. Sift matcha into a bowl. Add 78°C water; whisk briskly in a W motion for 20 seconds until frothy, no clumps. Stir in honey while warm so it dissolves.
2. Pour milk into a tall glass, then add ice.
3. Pour matcha in a thin stream over a spoon onto the milk for clean layers. Stir before drinking.
Tip: 78°C water (1g matcha to 17g water) keeps it sweet; boiling water makes it bitter.
`;

const outputPath = process.argv[2] ?? "/output/entry.txt";
writeFileSync(outputPath, entry, "utf8");
