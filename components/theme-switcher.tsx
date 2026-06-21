"use client";

import { Dropdown, Button, Label } from "@heroui/react";
import { Laptop, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const ThemeSwitcher = () => {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  // useEffect only runs on the client, so now we can safely show the UI
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button variant="ghost" size="sm" isIconOnly isDisabled aria-label="Theme switcher">
        <Sun size={16} className="text-muted-foreground" />
      </Button>
    );
  }

  const ICON_SIZE = 16;

  const handleSelection = (keys: any) => {
    if (keys !== "all") {
      const selectedValue = Array.from(keys)[0] as string;
      setTheme(selectedValue);
    }
  };

  return (
    <Dropdown>
      <Dropdown.Trigger>
        <Button variant="ghost" size="sm" isIconOnly aria-label="Theme switcher">
          {theme === "light" ? (
            <Sun size={ICON_SIZE} className="text-muted" />
          ) : theme === "dark" ? (
            <Moon size={ICON_SIZE} className="text-muted" />
          ) : (
            <Laptop size={ICON_SIZE} className="text-muted" />
          )}
        </Button>
      </Dropdown.Trigger>
      <Dropdown.Popover>
        <Dropdown.Menu
          selectionMode="single"
          selectedKeys={theme ? new Set([theme]) : new Set()}
          onSelectionChange={handleSelection}
        >
          <Dropdown.Item id="light" textValue="Light">
            <div className="flex gap-2 items-center">
              <Sun size={ICON_SIZE} className="text-muted" />
              <Label>Light</Label>
            </div>
            <Dropdown.ItemIndicator />
          </Dropdown.Item>
          <Dropdown.Item id="dark" textValue="Dark">
            <div className="flex gap-2 items-center">
              <Moon size={ICON_SIZE} className="text-muted" />
              <Label>Dark</Label>
            </div>
            <Dropdown.ItemIndicator />
          </Dropdown.Item>
          <Dropdown.Item id="system" textValue="System">
            <div className="flex gap-2 items-center">
              <Laptop size={ICON_SIZE} className="text-muted" />
              <Label>System</Label>
            </div>
            <Dropdown.ItemIndicator />
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
};

export { ThemeSwitcher };
