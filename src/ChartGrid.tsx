import { For, createMemo } from 'solid-js';
import { useParams } from '@solidjs/router';
import type { Framework } from '../data/index';
import { frameworks } from '../data/index';

type Category = 'retention' | 'interest' | 'usage' | 'awareness';
const categories: Category[] = ['retention', 'interest', 'usage', 'awareness'];

export default function ChartGrid() {

    const params = useParams();
    const category = createMemo<Category>(() =>
        categories.includes(params.category as Category)
            ? (params.category as Category)
            : 'retention'
    );

    const allYears = createMemo(() => {
        const years = new Set<number>();
        frameworks.forEach(framework => {
            framework.surveys.forEach(survey => years.add(survey.year));
        });
        return Array.from(years).sort();
    });

    return (
        <section class='chart' data-cy='chart'>
            <div class='chart-header-row'>
                <div class='chart-cell' data-cy='chart-header-cell'></div> {/* Tom header cell */}
                <For each={allYears()}>
                    {(year) => (
                        <div
                            class='chart-cell'
                            data-cy='chart-header-cell'
                        >
                            {year}
                        </div>
                    )}
                </For>
                <div class='chart-cell' data-cy='chart-header-cell'></div> {/* Tom header cell */}
            </div>
            <For each={frameworks}>
                {(framework: Framework, frameworkIndex: () => number) => (
                    <div class='chart-data-row'>
                        <div
                            class='horizontal-line'
                            style={{
                                "background-color": framework.color
                            }}
                            />
                        <div
                            class='chart-cell framework-name'
                            data-index={frameworkIndex()}
                            data-cy='chart-data-cell'
                            style={{
                                color: framework.color,
                                "font-weight": 600
                            }}
                        >
                            {framework.name}
                        </div>
                        <For each={allYears()} fallback={<div>Loading survey data...</div>}>
                            {(year: Number, yearIndex: () => number) => {
                                const survey = framework.surveys.find(s => s.year === year);
                                return (
                                <div
                                    class='chart-cell'
                                    data-cy='chart-data-cell'
                                    style={{
                                        color: framework.color
                                    }}
                                >
                                    {survey ? (
                                    <div
                                        class='chart-cell chart-circle chart-text'
                                        data-index={yearIndex()}
                                        data-cy='chart-circle'
                                        style={{
                                            "border-color": framework.color
                                    }}
                                >
                                        {survey[category()] !== null ? `${survey[category()]}%` : ""}
                                    </div>
                                    ) : null}
                                </div>
                                );
                            }}
                        </For>
                        <div
                            class='chart-cell'
                            data-index={frameworkIndex()}
                            data-cy='chart-data-cell'
                            style={{
                                color: framework.color,
                                "font-weight": 600
                            }}
                        >
                            {framework.name}
                        </div>
                    </div>
                )}
            </For>
        </section>
    );
}