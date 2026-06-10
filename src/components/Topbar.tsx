import { ChevronDown, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { siteConfig } from '../data/site';
import { allSections } from '../lib/content';
import { DocSearch } from './DocSearch';

type ThemeMode = 'clay' | 'dark' | 'neo';

const themeStorageKey = 'realmerouter-docs-clay-theme';

function normalizeTheme(value: string | null): ThemeMode | null {
  if (value === 'light') return 'clay';
  if (value === 'clay' || value === 'dark' || value === 'neo') return value;
  return null;
}

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'clay';

  try {
    return normalizeTheme(window.localStorage.getItem(themeStorageKey)) ?? 'clay';
  } catch {
    return 'clay';
  }
}

function persistTheme(theme: ThemeMode) {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(themeStorageKey, theme);
  } catch {
    // Storage may be unavailable in restricted browser contexts.
  }
}

const themeOptions = [
  { value: 'clay', label: '日间', icon: Sun },
  { value: 'dark', label: '暗夜', icon: Moon },
  { value: 'neo', label: 'Neo', icon: Sparkles },
] satisfies Array<{ value: ThemeMode; label: string; icon: typeof Sun }>;

function ThemeSwitcher({
  theme,
  onChange,
}: {
  theme: ThemeMode;
  onChange: (theme: ThemeMode) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const activeOption = themeOptions.find((option) => option.value === theme) ?? themeOptions[0];
  const ActiveIcon = activeOption.icon;

  const selectTheme = (nextTheme: ThemeMode) => {
    onChange(nextTheme);
    setExpanded(false);
  };

  return (
    <div
      className={expanded ? 'theme-switcher is-open' : 'theme-switcher'}
      onBlur={(event) => {
        const nextTarget = event.relatedTarget;
        if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
          setExpanded(false);
        }
      }}
    >
      <button
        className="theme-trigger"
        type="button"
        aria-haspopup="menu"
        aria-expanded={expanded}
        aria-label={`当前主题：${activeOption.label}。点击切换主题`}
        onClick={() => setExpanded((value) => !value)}
      >
        <ActiveIcon size={18} strokeWidth={3} />
        <span>{activeOption.label}</span>
        <ChevronDown className="theme-chevron" size={16} strokeWidth={3} />
      </button>

      {expanded ? (
        <div className="theme-menu" role="menu" aria-label="选择主题模式">
          {themeOptions.map((option) => {
            const Icon = option.icon;
            const selected = option.value === theme;
            return (
              <button
                className={selected ? 'theme-menu-option is-active' : 'theme-menu-option'}
                type="button"
                key={option.value}
                role="menuitemradio"
                aria-checked={selected}
                onClick={() => selectTheme(option.value)}
              >
                <Icon size={16} strokeWidth={3} />
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

export function Topbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  const close = () => setOpen(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme === 'dark' ? 'dark' : 'light';
    persistTheme(theme);
  }, [theme]);

  return (
    <header className={open ? 'topbar is-mobile-open' : 'topbar'}>
      <div className="topbar-inner">
        <Link className="brand" to="/" onClick={close}>
          <span className="brand-mark">RR</span>
          <span className="brand-copy">
            <strong>{siteConfig.name}</strong>
            <small>router docs</small>
          </span>
        </Link>

        <nav className="topbar-nav-desktop top-nav" aria-label="主导航">
          {allSections.map((section) => (
            <NavLink
              key={section.id}
              className={({ isActive }) =>
                isActive ? 'top-nav-link is-active' : 'top-nav-link'
              }
              to={section.path}
            >
              {section.title}
            </NavLink>
          ))}
        </nav>

        <div className="topbar-search-wrap">
          <DocSearch onNavigate={close} />
        </div>

        <div className="topbar-actions">
          <ThemeSwitcher theme={theme} onChange={setTheme} />
          <a className="topbar-button" href={siteConfig.consoleUrl} rel="noreferrer" target="_blank">
            控制台
          </a>
          <Link className="topbar-button topbar-button-primary" to="/start">
            新手开始
          </Link>
        </div>

        <button
          className="topbar-hamburger"
          type="button"
          aria-label={open ? '关闭导航' : '打开导航'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} strokeWidth={3} /> : <Menu size={20} strokeWidth={3} />}
        </button>
      </div>

      {open ? (
        <div className="topbar-mobile-panel">
          <nav className="topbar-mobile-nav" aria-label="移动端导航">
            {allSections.map((section) => (
              <NavLink
                key={section.id}
                className={({ isActive }) =>
                  isActive ? 'topbar-mobile-link is-active' : 'topbar-mobile-link'
                }
                to={section.path}
                onClick={close}
              >
                {section.title}
              </NavLink>
            ))}
          </nav>
          <div className="topbar-mobile-actions">
            <ThemeSwitcher theme={theme} onChange={setTheme} />
            <Link className="topbar-button topbar-button-primary" to="/start" onClick={close}>
              新手开始
            </Link>
            <a
              className="topbar-button"
              href={siteConfig.consoleUrl}
              rel="noreferrer"
              target="_blank"
            >
              控制台
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
