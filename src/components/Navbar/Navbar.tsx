import styles from './Navbar.module.scss';
import { useEffect, useState, type FC } from "react";
import logo from '../../assets/images/logo/logo-transparent.svg';

const SECTIONS = [
    { id: 'home', label: '00/ Index' },
    { id: 'games', label: '01/ Games' },
    { id: 'mission', label: '02/ Mission' },
    { id: 'crew', label: '03/ Crew' },
] as const;

const Marker: FC = () => (
    <svg
        className={styles.marker}
        width="0.7em"
        height="0.7em"
        viewBox="0 0 10 10"
        aria-hidden="true"
    >
        <path d="M5 0 L10 5 L5 10 L0 5 Z" fill="currentColor" />
    </svg>
);

const MenuIcon: FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 24 24">
        <path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"></path>
    </svg>
);

const CloseIcon: FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="1.5em" height="1.5em" viewBox="0 0 24 24">
        <path fill="currentColor" d="M18.3 5.71L12 12.01l-6.3-6.3l-1.41 1.41l6.3 6.3l-6.3 6.29l1.41 1.41l6.3-6.29l6.3 6.29l1.41-1.41l-6.3-6.29l6.3-6.3z"></path>
    </svg>
);

const Navbar: FC = () => {
    const [activeId, setActiveId] = useState<string>(SECTIONS[0].id);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const sections = SECTIONS
            .map(({ id }) => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null);

        if (sections.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                }
            },
            { rootMargin: '-50% 0px -50% 0px', threshold: 0 }
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    // Lock page scroll while the mobile overlay menu is open.
    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    const navList = (
        <ul className={styles.navLinks}>
            {SECTIONS.map(({ id, label }) => {
                const isActive = activeId === id;
                return (
                    <li key={id}>
                        <a
                            href={`#${id}`}
                            className={isActive ? styles.active : undefined}
                            aria-current={isActive ? 'true' : undefined}
                            onClick={() => setMenuOpen(false)}
                        >
                            {isActive && <Marker />}
                            {label}
                        </a>
                    </li>
                );
            })}
        </ul>
    );

    return (
        <nav className={styles.nav} data-section={activeId}>
            <img className={styles.logo} src={logo} alt="AnaphylactiK Logo" />

            <div className={styles.navLinksDesktop}>{navList}</div>

            <div className={styles.playButton}>
                <a href="https://itch.io/" target="_blank" rel="noopener noreferrer">
                    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M22 11v2h-1v1h-1v1h-2v1h-2v1h-1v1h-2v1h-2v1h-1v1H8v1H6v1H3v-1H2V2h1V1h3v1h2v1h2v1h1v1h2v1h2v1h1v1h2v1h2v1h1v1z"></path>
                    </svg>
                    Play PDK2003
                </a>
            </div>

            <button
                type="button"
                className={styles.menuToggle}
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-menu"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
                {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>

            <div
                id="mobile-nav-menu"
                className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
            >
                {navList}
            </div>
        </nav>
    );
};

export default Navbar;
