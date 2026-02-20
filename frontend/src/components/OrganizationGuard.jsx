import { useClerk, useOrganization, useUser } from "@clerk/clerk-react";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";

export default function OrganizationGuard({ children }) {
  const { slug } = useParams();
  const { organization, isLoaded: orgLoaded } = useOrganization();
  const { user, isLoaded: userLoaded } = useUser();
  const { setActive } = useClerk();
  const navigate = useNavigate();

  // Track if we have already called setActive for the current slug
  const switchingTo = useRef(null);

  useEffect(() => {
    // 1. Wait for Clerk data
    if (!orgLoaded || !userLoaded || !slug) return;

    // 2. Check if we're already on the right org
    if (organization?.slug === slug) {
      switchingTo.current = null; // Reset the ref
      return;
    }

    // 3. Check if we're already in the process of switching to this slug
    if (switchingTo.current === slug) return;

    // 4. Find the membership
    const membership = user.organizationMemberships.find(
      (m) => m.organization.slug === slug,
    );

    if (membership) {
      switchingTo.current = slug; // Mark that we are switching
      console.log(`Syncing URL slug "${slug}" with Clerk state...`);

      setActive({ organization: membership.organization.id }).catch((err) => {
        console.error("Failed to switch org:", err);
        navigate("/");
      });
    } else {
      // Slug is garbage or user isn't a member
      navigate("/");
    }
  }, [slug, organization, orgLoaded, userLoaded, setActive, user, navigate]);

  // DERIVED LOADING STATE
  // We are "Loading" if Clerk isn't ready OR if the URL slug doesn't match the current org
  const isSyncing = organization?.slug !== slug;

  if (!orgLoaded || !userLoaded || isSyncing) {
    return (
      <div className="p-10 text-center text-gray-500 font-medium italic">
        Synchronizing Workspace...
      </div>
    );
  }

  return children;
}
