import { ChevronRight } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { allSections, getDocsByBucket, getDocsForSection } from '../lib/content';

export function DocsSidebar() {
  const location = useLocation();

  return (
    <nav className="docs-sidebar">
      <p className="docs-sidebar-label">Docs</p>
      <div className="docs-tree">
        {allSections.map((section) => {
          const expanded =
            location.pathname === section.path || location.pathname.startsWith(`${section.path}/`);
          const groups = getDocsByBucket(section);
          const plainDocs = getDocsForSection(section.id);

          return (
            <div
              key={section.id}
              className={expanded ? 'docs-tree-group is-expanded' : 'docs-tree-group'}
            >
              <Link
                className={
                  location.pathname === section.path
                    ? 'docs-tree-link docs-tree-parent is-active'
                    : 'docs-tree-link docs-tree-parent'
                }
                to={section.path}
              >
                <span>{section.title}</span>
                <ChevronRight className="docs-tree-chevron" size={14} strokeWidth={3} />
              </Link>

              {expanded ? (
                <div className="docs-tree-children">
                  {section.sidebarSubGroups && section.secondaryGroups?.length
                    ? groups.map((group) => (
                        <div className="docs-tree-subgroup" key={group.id}>
                          <span className="docs-tree-subgroup-label">{group.title}</span>
                          {group.docs.map((doc) => (
                            <NavLink
                              key={doc.slug}
                              className={({ isActive }) =>
                                isActive
                                  ? 'docs-tree-link docs-tree-child is-active'
                                  : 'docs-tree-link docs-tree-child'
                              }
                              to={doc.slug}
                            >
                              {doc.title}
                            </NavLink>
                          ))}
                        </div>
                      ))
                    : plainDocs.map((doc) => (
                        <NavLink
                          key={doc.slug}
                          className={({ isActive }) =>
                            isActive
                              ? 'docs-tree-link docs-tree-child is-active'
                              : 'docs-tree-link docs-tree-child'
                          }
                          to={doc.slug}
                        >
                          {doc.title}
                        </NavLink>
                      ))}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </nav>
  );
}
