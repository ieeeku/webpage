import type { Metadata } from "next";
import Avatar from "@/components/Avatar";
import {
  membersByTier,
  membersByGroup,
  tierLabels,
  executiveGroups,
  Member,
} from "@/lib/data/team";

export const metadata: Metadata = { title: "People" };

function displayEmail(email: string) {
  return email.replace("@", "(at)");
}

function MemberInfo({ member }: { member: Member }) {
  const contactClass =
    "mt-1 block text-body text-secondary transition-colors hover:text-tertiary";

  return (
    <div>
      <span className="font-mono text-label uppercase text-tertiary">
        {member.position}
      </span>

      <p className="mt-2 text-h1 text-primary">{member.name}</p>

      {member.department && (
        <p className="mt-1 text-body text-secondary">{member.department}</p>
      )}

      {member.email && (
        <a href={`mailto:${member.email}`} className={contactClass}>
          {displayEmail(member.email)}
        </a>
      )}

      {member.tel && (
        <a href={`tel:${member.tel.replace(/\s/g, "")}`} className={contactClass}>
          {member.tel}
        </a>
      )}
    </div>
  );
}

function FeaturedMember({ member }: { member: Member }) {
  return (
    <div className="flex h-full flex-col items-start gap-6 rounded-lg bg-surface p-8 sm:flex-row sm:items-center">
      <Avatar name={member.name} src={member.avatar} size="lg" />
      <MemberInfo member={member} />
    </div>
  );
}

function FeaturedGrid({ members }: { members: Member[] }) {
  return (
    <div className="mt-6 flex flex-wrap justify-center gap-4">
      {members.map((member) => (
        <div
          key={member.name}
          className="w-full min-w-0 md:w-[calc(50%-0.5rem)]"
        >
          <FeaturedMember member={member} />
        </div>
      ))}
    </div>
  );
}

function CommitteeListItem({ member }: { member: Member }) {
  return (
    <div className="rounded-lg border border-secondary/20 bg-surface px-6 py-5">
      <p className="font-medium text-primary">{member.name}</p>
      <p className="mt-1 text-body text-secondary">{member.department}</p>
    </div>
  );
}

export default function PeoplePage() {
  const advisor = membersByTier(0);
  const leadership = membersByTier(1);
  const committee = membersByTier(4);

  return (
    <main>
      <section className="border-b border-secondary/20">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 md:px-10 md:pb-14 md:pt-20">
          <p className="font-mono text-label uppercase text-tertiary">
            # People
          </p>

          <h1 className="mt-3 text-display-sm text-primary">
            The branch, by committee.
          </h1>

          <p className="mt-4 max-w-lg text-body text-secondary">
            Students across multiple engineering departments run the branch —
            from the chair down to the coordinators who plan each society&apos;s
            calendar.
          </p>
        </div>
      </section>

      <section className="border-b border-secondary/20">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:px-10 md:py-16">
          <p className="font-mono text-label uppercase text-secondary">
            {tierLabels[0].kicker}
          </p>
          <FeaturedGrid members={advisor} />
        </div>
      </section>

      <section className="border-b border-secondary/20">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:px-10 md:py-16">
          <p className="font-mono text-label uppercase text-secondary">
            {tierLabels[1].kicker}
          </p>
          <FeaturedGrid members={leadership} />
        </div>
      </section>

      <section className="border-b border-secondary/20">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:px-10 md:py-16">
          <p className="font-mono text-label uppercase text-secondary">
            {tierLabels[2].kicker}
          </p>

          <div className="mt-10 space-y-12">
            {executiveGroups.map((group) => {
              const groupMembers = membersByGroup(group.id);
              return (
                <div key={group.id}>
                  <h2 className="font-mono text-[0.95rem] font-bold tracking-[0.02em] text-primary">
                    {group.title}
                  </h2>
                  <FeaturedGrid members={groupMembers} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:px-10 md:py-20">
          <p className="font-mono text-label uppercase text-secondary">
            {tierLabels[4].kicker}
          </p>
          <p className="mt-3 max-w-2xl text-body text-secondary">
            Members of the General Committee support branch operations and
            contribute to IEEE KU initiatives across departments.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {committee.map((member) => (
              <CommitteeListItem key={member.name} member={member} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
