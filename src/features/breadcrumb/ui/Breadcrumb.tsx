"use client";

import {
  Breadcrumb as Crumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/shared/components/ui/breadcrumb";
import { ROUTES } from "@/shared/config";
import { QUERY_PARAMS } from "@/shared/config/query";
import { useQueryState } from "nuqs";

const Breadcrumb = () => {
  const [selectedName] = useQueryState(QUERY_PARAMS.selected.name);

  return (
    <Crumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href={ROUTES.dashboard}>Dashboard</BreadcrumbLink>
        </BreadcrumbItem>

        <BreadcrumbSeparator />

        <BreadcrumbItem>
          {selectedName ? (
            <BreadcrumbPage>{selectedName}</BreadcrumbPage>
          ) : (
            <BreadcrumbPage>Overview</BreadcrumbPage>
          )}
        </BreadcrumbItem>
      </BreadcrumbList>
    </Crumb>
  );
};

Breadcrumb.displayName = "Breadcrumb";

export { Breadcrumb };
