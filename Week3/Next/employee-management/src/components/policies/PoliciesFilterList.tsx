"use client";

import { useMemo, useState } from "react";
import { formatDisplayDate } from "@/lib/format";
import type { CompanyPolicy } from "@/types/employee";
import styles from "./PoliciesFilterList.module.scss";

interface PoliciesFilterListProps {
  initialPolicies: CompanyPolicy[];
}

export function PoliciesFilterList({
  initialPolicies,
}: PoliciesFilterListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = useMemo(
    () => Array.from(new Set(initialPolicies.map((p) => p.category))).sort(),
    [initialPolicies]
  );

  const filteredPolicies = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return initialPolicies.filter((policy) => {
      const matchesCategory =
        selectedCategory === "all" || policy.category === selectedCategory;
      const matchesSearch =
        query.length === 0 ||
        policy.title.toLowerCase().includes(query) ||
        policy.summary.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [initialPolicies, searchQuery, selectedCategory]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 || selectedCategory !== "all";

  const handleClear = () => {
    setSearchQuery("");
    setSelectedCategory("all");
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Company Policies</h1>
        <p className={styles.subtitle}>
          Official workplace, attendance, leave, and security policies stored in
          Supabase.
        </p>
      </header>

      <section
        className={styles.filterBar}
        aria-label="Filter company policies"
      >
        <div className={styles.field}>
          <label htmlFor="policy-search" className={styles.label}>
            Search Policies
          </label>
          <input
            id="policy-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search by policy title or summary..."
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="policy-category" className={styles.label}>
            Category
          </label>
          <select
            id="policy-category"
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            className={styles.select}
          >
            <option value="all">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleClear}
          disabled={!hasActiveFilters}
          className={styles.clearButton}
        >
          Clear Filters
        </button>
      </section>

      {filteredPolicies.length === 0 ? (
        <section className={styles.emptyCard}>
          <h2 className={styles.emptyTitle}>No matching policies</h2>
          <p className={styles.emptyText}>
            Try clearing your search or selecting a different category.
          </p>
        </section>
      ) : (
        <div className={styles.policyList}>
          {filteredPolicies.map((policy) => (
            <article key={policy.id} className={styles.policyCard}>
              <div className={styles.policyTop}>
                <h2 className={styles.policyTitle}>{policy.title}</h2>
                <div className={styles.policyMeta}>
                  <span className={styles.categoryBadge}>{policy.category}</span>
                  <span className={styles.versionTag}>{policy.version}</span>
                </div>
              </div>
              <p className={styles.summary}>{policy.summary}</p>
              <p className={styles.details}>{policy.details}</p>
              <p className={styles.effective}>
                Effective from {formatDisplayDate(policy.effectiveDate)}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
