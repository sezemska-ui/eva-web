import { LABEL } from "./Ui";
import RecommendationReveal from "./RecommendationReveal";

// Skutečná odpověď ChatGPT, zapsaná 23. 11. 2026. Na webu jen názvy podniků.
export const TEST_QUERY = "Romantický wellness hotel v Českém ráji";
export const TEST_TOOL = "ChatGPT";
export const TEST_RECORDED = "Eva Sezemská dne 23. 11. 2026";

const recommended = [
  "EA Zámecký hotel Hrubá Skála",
  "Cihloffka",
  "Černá louže",
  "Vila Čapek",
  "Biokolna – Suites & Spa",
  "Hotel Pošta",
];

export const TEST_COUNT = recommended.length;

export default function RecommendationTest() {
  return (
    <div className="flex flex-col gap-6 border border-rule bg-paper p-6 sm:p-10">
      <p className={LABEL}>odpověď {TEST_TOOL}</p>
      <RecommendationReveal names={recommended} tool={TEST_TOOL} />
    </div>
  );
}
