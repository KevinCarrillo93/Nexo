"use client";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import Sidebaritem from "../SidebarItem/Sidebaritem";
import {
  dataGeneralSidebar,
  dataSupportSidebar,
  dataToolSidebar,
} from "./SidebarRoutes.data";

export function SidebarRoutes() {
  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <div className="p-2 md:p-6">
          <p className="text-slate-500 mb-2">GENERAL</p>
          {dataGeneralSidebar.map((item) => (
            <Sidebaritem key={item.label} item={item} />
          ))}
        </div>

        <Separator />

        <div className="p-2 md:p-6">
          <p className="text-slate-500 mb-2">TOOLS</p>
          {dataToolSidebar.map((item) => (
            <Sidebaritem key={item.label} item={item} />
          ))}
        </div>

        <Separator />

        <div className="p-2 md:p-6">
          <p className="text-slate-500 mb-2">SETTINGS</p>
          {dataSupportSidebar.map((item) => (
            <Sidebaritem key={item.label} item={item} />
          ))}
        </div>
      </div>
      <div>
        <div className="text-center p-6">
          <Button variant="outline" className="w-full cursor-pointer">
            Upgrade Plan
          </Button>
        </div>
        <Separator />
        <footer className="mt-3 p-3 text-center">
          2026. All rights reserved
        </footer>
      </div>
    </div>
  );
}
