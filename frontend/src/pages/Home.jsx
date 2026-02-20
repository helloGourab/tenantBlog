// src\pages\Home.jsx
import { OrganizationList } from "@clerk/clerk-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center p-20">
      <h2 className="text-2xl mb-4 font-semibold">
        Select or Create an Organization
      </h2>
      <OrganizationList
        hidePersonal
        afterCreateOrganizationUrl={(org) => `/${org.slug}`}
        afterSelectOrganizationUrl={(org) => `/${org.slug}`}
      />
    </div>
  );
}
