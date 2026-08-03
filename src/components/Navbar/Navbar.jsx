import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import Icon from '../../assets/icons';
import Logo from '../common/Logo';
import Button from '../common/Button';
import useScrollPosition from '../../hooks/useScrollPosition';
import useBodyScrollLock from '../../hooks/useBodyScrollLock';
import useScrollSpy from '../../hooks/useScrollSpy';
import { navLinks, navCta, topBar } from '../../data/navigation';
import styles from './Navbar.module.css';

const EASE = [0.16, 1, 0.3, 1];
const SECTION_IDS = ['top', 'stats', 'about', 'team', 'ecosystem', 'brands', 'companies', 'events', 'contact'];

const menuVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4, ease: EASE } },
  exit: { opacity: 0, transition: { duration: 0.3, ease: EASE } },
};

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const dropdownVariants = {
  hidden: { opacity: 0, y: -8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.18, ease: EASE } },
};

/**
 * Reproduces innopark.com.tr's real navigation exactly: same top bar,
 * same primary links, same three dropdown menus (Hakkımızda, Ekosistem,
 * İletişim), same "Başvuru Yap" call to action — restyled as a hairline
 * paper bar with a navy full-screen mobile gallery.
 */
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [openMobileGroup, setOpenMobileGroup] = useState(null);
  const closeTimer = useRef(null);
  const scrollY = useScrollPosition();
  const isScrolled = scrollY > 24;
  const activeSection = useScrollSpy(SECTION_IDS);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.2 });

  useBodyScrollLock(isMenuOpen);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setOpenMobileGroup(null);
  };

  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setOpenDropdown(null), 120);
  };
  const openNow = (label) => {
    window.clearTimeout(closeTimer.current);
    setOpenDropdown(label);
  };

  return (
    <header className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <motion.div className={styles.progress} style={{ scaleX: progress }} aria-hidden="true" />

      <div className={`container ${styles.topBar}`}>
        <div className={styles.topContact}>
          <a href={topBar.phone.href}>{topBar.phone.label}</a>
          <span className={styles.topDivider} aria-hidden="true" />
          <a href={topBar.email.href}>{topBar.email.label}</a>
        </div>
        <ul className={styles.topSocial}>
          {topBar.social.map((item) => (
            <li key={item.id}>
              <a href={item.href} target="_blank" rel="noreferrer noopener" aria-label={item.id}>
                <Icon name={item.id} size={14} strokeWidth={1.8} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className={`container ${styles.inner}`}>
        <Logo theme={isMenuOpen || !isScrolled ? 'dark' : 'light'} />

        <nav className={styles.desktopNav} aria-label="Ana menü">
          <ul className={styles.links}>
            {navLinks.map((link) => {
              const isActive = link.href === `#${activeSection}`;
              return (
              <li
                key={link.label}
                className={styles.linkItem}
                onMouseEnter={() => link.dropdown && openNow(link.label)}
                onMouseLeave={() => link.dropdown && scheduleClose()}
              >
                <a
                  href={link.href}
                  className={`caps ${styles.link} ${isActive ? styles.linkActive : ''}`}
                  aria-haspopup={link.dropdown ? 'true' : undefined}
                  aria-expanded={link.dropdown ? openDropdown === link.label : undefined}
                  aria-current={isActive ? 'true' : undefined}
                  onFocus={() => link.dropdown && openNow(link.label)}
                >
                  {link.label}
                  {link.dropdown && <span className={styles.caret} aria-hidden="true" />}
                  {isActive && <motion.span layoutId="navActiveDot" className={styles.activeDot} />}
                </a>

                {link.dropdown && (
                  <AnimatePresence>
                    {openDropdown === link.label && (
                      <motion.ul
                        className={styles.dropdown}
                        variants={dropdownVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                      >
                        {link.dropdown.map((sub) => (
                          <li key={sub.label}>
                            <a href={sub.href} className={styles.dropdownLink}>
                              {sub.label}
                            </a>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                )}
              </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.actions}>
          <span className={`caps ${styles.langToggle}`}>TR</span>
          <Button href={navCta.href} variant="solid" className={styles.cta}>
            {navCta.label}
          </Button>
          <button
            type="button"
            className={`${styles.menuToggle} ${isMenuOpen ? styles.menuToggleOpen : ''}`}
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
          >
            <Icon name={isMenuOpen ? 'close' : 'menu'} size={24} strokeWidth={1.6} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            className={styles.mobileMenu}
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <nav aria-label="Mobil menü">
              <motion.ul className={styles.mobileLinks} variants={listVariants}>
                {navLinks.map((link) => {
                  const isGroupOpen = openMobileGroup === link.label;
                  return (
                    <motion.li key={link.label} variants={itemVariants} className={styles.mobileItem}>
                      {link.dropdown ? (
                        <>
                          <button
                            type="button"
                            className={styles.mobileLink}
                            onClick={() => setOpenMobileGroup(isGroupOpen ? null : link.label)}
                            aria-expanded={isGroupOpen}
                          >
                            {link.label}
                            <span
                              className={`${styles.mobileCaret} ${isGroupOpen ? styles.mobileCaretOpen : ''}`}
                              aria-hidden="true"
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {isGroupOpen && (
                              <motion.ul
                                className={styles.mobileSubList}
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.35, ease: EASE }}
                              >
                                {link.dropdown.map((sub) => (
                                  <li key={sub.label}>
                                    <a
                                      href={sub.href}
                                      className={styles.mobileSubLink}
                                      onClick={closeMenu}
                                    >
                                      {sub.label}
                                    </a>
                                  </li>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <a href={link.href} className={styles.mobileLink} onClick={closeMenu}>
                          {link.label}
                        </a>
                      )}
                    </motion.li>
                  );
                })}
              </motion.ul>
            </nav>
            <motion.div className={styles.mobileFooter} variants={itemVariants}>
              <p className={`caps ${styles.mobileMeta}`}>{topBar.phone.label}</p>
              <Button href={navCta.href} variant="outlineDark" onClick={closeMenu}>
                {navCta.label}
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
