import { useRef, useState, type FC } from 'react';
import styles from './CrewSection.module.scss';
import { CrewMembers, type CrewMemberInterface } from './CrewMembers';
import SectionTag from '../SectionTag/SectionTag';
import { getSocial } from './SocialLink';
import DitheredAvatar from './DitheredAvatar';

interface CrewCardProps {
    member: CrewMemberInterface;
    index: number;
}

const CrewCard: FC<CrewCardProps> = ({ member, index }) => {
    // Hover gives a preview flip; clicking pins the card open so it can be read
    // without holding the mouse over it.
    const [pinned, setPinned] = useState(false);
    const record = `#${String(index + 1).padStart(3, '0')}`;

    // A click still fires after a drag-to-select gesture (mousedown -> drag ->
    // mouseup on the same element), so a plain onClick would flip the card out
    // from under someone selecting the bio text. Track whether the pointer
    // moved or left a selection between mousedown and mouseup and suppress the
    // flip in that case.
    const dragStartRef = useRef<{ x: number; y: number } | null>(null);
    const suppressClickRef = useRef(false);
    const DRAG_THRESHOLD = 5;

    return (
        <article
            className={`${styles.crewCard} ${pinned ? styles.pinned : ''}`}
            role="button"
            tabIndex={0}
            aria-pressed={pinned}
            aria-label={`${member.name} — flip card`}
            onMouseDown={(e) => {
                dragStartRef.current = { x: e.clientX, y: e.clientY };
            }}
            onMouseUp={(e) => {
                const start = dragStartRef.current;
                const moved = start
                    ? Math.hypot(e.clientX - start.x, e.clientY - start.y) > DRAG_THRESHOLD
                    : false;
                const hasSelection = (window.getSelection()?.toString().length ?? 0) > 0;
                suppressClickRef.current = moved || hasSelection;
            }}
            onClick={() => {
                if (suppressClickRef.current) {
                    suppressClickRef.current = false;
                    return;
                }
                setPinned((p) => !p);
            }}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setPinned((p) => !p);
                }
            }}
        >
            <div className={styles.inner}>
                {/* Front: avatar */}
                <div className={styles.front}>
                    <div className={styles.heading}>
                        <span>Record</span>
                        <span className={styles.number}>{record}</span>
                    </div>
                    <DitheredAvatar
                        className={styles.avatar}
                        src={member.imageUrl}
                        alt={member.name}
                    />
                    <h3 className={styles.name}>{member.name}</h3>
                    <ul className={styles.roles}>
                        {member.role.map((role) => (
                            <li key={role} className={styles.role}>
                                {role}
                            </li>
                        ))}
                    </ul>
                    <div className={styles.divider}></div>
                    <ul className={styles.links}>
                        {member.links.map((link) => {
                            const social = getSocial(link);
                            return (
                                <li key={link}>
                                    <a
                                        href={link}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={social.label}
                                        title={social.label}
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        {social.icon}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                    <span className={styles.flipHint} aria-hidden="true">
                        ↻ Flip
                    </span>
                </div>

                {/* Back */}
                <div className={styles.back}>
                    <div className={styles.heading}>
                        <span>Record</span>
                        <span className={styles.number}>{record}</span>
                    </div>
                    <h3 className={styles.name}>{member.name}</h3>
                    <ul className={styles.roles}>
                        {member.role.map((role) => (
                            <li key={role} className={styles.role}>
                                {role}
                            </li>
                        ))}
                    </ul>
                    <div className={styles.divider}></div>
                    {/* Only the bio and below scroll; the heading/name/roles stay fixed */}
                    <div className={styles.backBody}>
                        <p className={styles.bio}>{member.bio}</p>
                        <div className={styles.divider}></div>
                        
                    </div>
                </div>
            </div>
        </article>
    );
};

const CrewSection: FC = () => {
    const leads = CrewMembers.filter((member) => member.isLead);
    const rest = CrewMembers.filter((member) => !member.isLead);

    return (
        <section className={styles.CrewSection} id="crew">
            <SectionTag number={3} label="Crew Manifest" variant="yellow" />

            <h3 className={styles.groupLabel}>Team Leads</h3>
            <div className={styles.crewMembers}>
                {leads.map((member, index) => (
                    <CrewCard member={member} index={index} key={member.name} />
                ))}
            </div>

            <h3 className={styles.groupLabel}>Crew</h3>
            <div className={styles.crewMembers}>
                {rest.map((member, index) => (
                    <CrewCard member={member} index={leads.length + index} key={member.name} />
                ))}
            </div>
        </section>
    );
}

export default CrewSection;
