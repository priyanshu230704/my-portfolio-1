"use client";

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Code2, Moon, Sun } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useTheme } from './ThemeProvider';
import { DARK_MODE_ENABLED } from '@/lib/theme';
import styles from './Navbar.module.css';

const homeSections = [
  { href: '/#skills', label: 'Skills' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/#contact', label: 'Contact' },
];

const navItems = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/resume', label: 'Resume' },
];

// Mobile menu: pages first, then home-page sections. Sections that duplicate
// a page (Projects) or the Hire Me button (Contact) are left out.
const mobilePages = [{ href: '/', label: 'Home' }, ...navItems];
const mobileSections = homeSections.filter(
  (s) => s.href !== '/#projects' && s.href !== '/#contact',
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [homeOpen, setHomeOpen] = useState(false);
  const homeRef = useRef<HTMLLIElement>(null);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const closeMenu = () => setIsOpen(false);
  const toggleMenu = () => setIsOpen((open) => !open);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!homeOpen) return;

    const onPointerDown = (e: MouseEvent) => {
      if (homeRef.current && !homeRef.current.contains(e.target as Node)) {
        setHomeOpen(false);
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [homeOpen]);

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href="/" className={styles.logoLink}>
            <span className={styles.logoIcon} aria-hidden>
              <Code2 size={18} strokeWidth={2.25} />
            </span>
            <span className={styles.logoText}>
              <span className={styles.logoPrimary}>Priyanshu</span>
              <span className={styles.logoSecondary}> Chavda</span>
            </span>
          </Link>
        </div>

        <button
          className={`${styles.menuToggle} ${isOpen ? styles.menuToggleHidden : ''}`}
          onClick={toggleMenu}
          aria-label="Open menu"
          aria-expanded={isOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={styles.navLinks}>
          <li
            ref={homeRef}
            className={styles.dropdownWrap}
            onMouseEnter={() => setHomeOpen(true)}
            onMouseLeave={() => setHomeOpen(false)}
          >
            {/* "Home" navigates; the chevron (or hover) opens the section list. */}
            <span className={styles.dropdownTrigger}>
              <Link
                href="/"
                className={`${styles.navLink} ${pathname === '/' ? styles.navLinkCurrent : ''}`}
                aria-current={pathname === '/' ? 'page' : undefined}
                onClick={() => setHomeOpen(false)}
              >
                Home
              </Link>
              <button
                type="button"
                className={styles.chevronBtn}
                onClick={() => setHomeOpen((open) => !open)}
                aria-expanded={homeOpen}
                aria-haspopup="true"
                aria-label="Show home page sections"
              >
                <ChevronDown size={16} className={`${styles.chevron} ${homeOpen ? styles.chevronOpen : ''}`} />
              </button>
            </span>
            <ul className={`${styles.dropdown} ${homeOpen ? styles.dropdownOpen : ''}`}>
              {homeSections.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={styles.dropdownItem}
                    onClick={() => setHomeOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          {navItems.map((item) => {
            const current = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`${styles.navLink} ${current ? styles.navLinkCurrent : ''}`}
                  aria-current={current ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          {DARK_MODE_ENABLED && (
            <li>
              <ThemeToggle />
            </li>
          )}
          <li>
            <Link href="/#contact" className={styles.contactBtn}>
              Hire Me
            </Link>
          </li>
        </ul>
      </div>

      <div
        className={`${styles.mobileMenu} ${isOpen ? styles.mobileMenuOpen : ''}`}
        // inert while closed: the off-screen links stay out of the tab order
        inert={!isOpen}
      >
        <div className={styles.mobileMenuHeader}>
          <span className={styles.mobileMenuLabel}>Menu</span>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <span></span>
            <span></span>
          </button>
        </div>

        <div className={styles.mobileNav}>
          <p className={styles.mobileGroupLabel}>Pages</p>
          <ul className={styles.mobileNavLinks}>
            {mobilePages.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`${styles.mobileLink} ${active ? styles.mobileLinkActive : ''}`}
                    aria-current={active ? 'page' : undefined}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <p className={styles.mobileGroupLabel}>On the home page</p>
          <ul className={styles.mobileNavLinks}>
            {mobileSections.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={styles.mobileLink} onClick={closeMenu}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.mobileMenuFooter}>
          {DARK_MODE_ENABLED && (
          <button type="button" className={styles.mobileThemeRow} onClick={toggleTheme}>
            <span>{theme === 'dark' ? 'Dark mode' : 'Light mode'}</span>
            <span className={styles.mobileThemeIcon} aria-hidden>
              {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
            </span>
          </button>
          )}
          <Link href="/#contact" className={styles.mobileContactBtn} onClick={closeMenu}>
            Hire Me
          </Link>
        </div>
      </div>

      <div
        className={`${styles.overlay} ${isOpen ? styles.overlayVisible : ''}`}
        onClick={closeMenu}
        aria-hidden={!isOpen}
      />
    </nav>
  );
};

export default Navbar;
