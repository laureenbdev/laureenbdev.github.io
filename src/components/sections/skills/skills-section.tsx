import React from 'react';
import { useTranslation } from 'react-i18next';
import './skills-section.scss';
import { skillsData, resolveSkillToProjectTech } from '../../../data/data';

interface SkillsSectionProps {
    sectionRef: (el: HTMLDivElement | null) => void;
    onSkillFilter?: (tech: string) => void;
}

const SkillsSection: React.FC<SkillsSectionProps> = ({ sectionRef, onSkillFilter }) => {
    const { t } = useTranslation();

    return (
        <section
            id="skills"
            className="section section-skills"
            ref={sectionRef}
            data-section-id="skills"
        >
            <div className="section-container">
                <div className="section-header">
                    <span className="section-number">02</span>
                    <h2 className="section-title">{t('sections.skills')}</h2>
                </div>
                <div className="skills-grid">
                    {skillsData.map((skill, index) => (
                        <div
                            key={index}
                            className="skill-category animate-on-scroll"
                            style={{ ['--appear-delay' as string]: `${index * 0.05}s` }}
                        >
                            <h3 className="skill-category-title">{t(skill.categoryKey)}</h3>
                            <div className="skill-items">
                                {[...skill.items]
                                    .sort((a, b) => {
                                        const aLinked = resolveSkillToProjectTech(a) !== null ? 0 : 1;
                                        const bLinked = resolveSkillToProjectTech(b) !== null ? 0 : 1;
                                        return aLinked - bLinked;
                                    })
                                    .map((item) => {
                                    const label = t(`skills.items.${item}`, { defaultValue: item });
                                    const projectTech = resolveSkillToProjectTech(item);
                                    const canFilter = projectTech !== null && onSkillFilter !== undefined;

                                    if (!canFilter || projectTech === null || !onSkillFilter) {
                                        return (
                                            <span key={item} className="skill-item">
                                                {label}
                                            </span>
                                        );
                                    }

                                    return (
                                        <button
                                            key={item}
                                            type="button"
                                            className="skill-item skill-item--link tooltip-anchor"
                                            onClick={() => onSkillFilter(projectTech)}
                                        >
                                            {label}
                                            <span className="tooltip top">
                                                {t('skills.filterProjects', { tech: label })}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SkillsSection;
