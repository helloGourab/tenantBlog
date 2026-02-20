import { UserButton, OrganizationSwitcher } from "@clerk/clerk-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between p-4 bg-slate-100 border-b">
      <Link to="/" className="text-xl font-bold">
        MultiBlog
      </Link>
      <div className="flex gap-4 items-center">
        {/* This allows users to switch between their orgs or personal account */}
        <OrganizationSwitcher
          hidePersonal
          afterCreateOrganizationUrl={(org) => `/${org.slug}`}
          afterSelectOrganizationUrl={(org) => `/${org.slug}`}
        />
        <UserButton />
      </div>
    </nav>
  );
}
