import { useState } from 'react';
import {
  CREDENTIAL_CATEGORIES,
  credentials,
  type CredentialFilterCategory,
} from '../data/credentials';
import { CredentialCard } from './CredentialCard';

export function Credentials() {
  const [activeCategory, setActiveCategory] = useState<CredentialFilterCategory>('All');

  const filteredCredentials =
    activeCategory === 'All'
      ? credentials
      : credentials.filter((item) => item.filterCategory === activeCategory);

  const countFor = (category: CredentialFilterCategory) =>
    category === 'All'
      ? credentials.length
      : credentials.filter((item) => item.filterCategory === category).length;

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3">
          <h2 className="text-4xl font-black text-foreground tracking-tighter uppercase">
            Credentials &amp; Certifications
          </h2>
          <p className="text-muted font-medium max-w-xl">
            Professional cybersecurity membership, career path capstones, and software developer certifications
          </p>
        </div>

        <div
          className="flex flex-wrap lg:flex-nowrap shrink-0 gap-2"
          role="group"
          aria-label="Filter credentials by category"
        >
          {CREDENTIAL_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-3 py-2 whitespace-nowrap rounded-none border text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 ${
                  isActive
                    ? 'bg-foreground text-background border-foreground'
                    : 'bg-card text-muted border-border hover:text-foreground hover:border-foreground'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[10px] font-mono ${
                    isActive ? 'text-background/75' : 'text-muted'
                  }`}
                >
                  {countFor(category)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCredentials.map((credential, index) => (
          <CredentialCard key={credential.id} index={index} {...credential} />
        ))}
      </div>
    </div>
  );
}
