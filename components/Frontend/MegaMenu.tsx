"use client";

import * as React from "react";
import Link from "next/link";

import { useIsMobile } from "@/hooks/use-mobile";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";


const megaMenu = [
  {
    title: "Top Booked",
    services: [
      {
        title: "Telehealth",
        slug: "tele-health",
        description:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam sunt impedit, saepe praesentium nisi aut quibusdam cumque non quo dolorem pariatur officia repellat? Deserunt vitae doloribus mollitia, optio explicabo atque.",
      },
      {
        title: "Video prescription refill",
        slug: "tele-health",
        description:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam sunt impedit, saepe praesentium nisi aut quibusdam cumque non quo dolorem pariatur officia repellat? Deserunt vitae doloribus mollitia, optio explicabo atque.",
      },
      {
        title: "In person doctor visit",
        slug: "tele-health",
        description:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam sunt impedit, saepe praesentium nisi aut quibusdam cumque non quo dolorem pariatur officia repellat? Deserunt vitae doloribus mollitia, optio explicabo atque.",
      },
      {
        title: "UTI consult",
        slug: "tele-health",
        description:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam sunt impedit, saepe praesentium nisi aut quibusdam cumque non quo dolorem pariatur officia repellat? Deserunt vitae doloribus mollitia, optio explicabo atque.",
      },
    ],
  },
  {
    title: "Doctors",
    services: [
      {
        title: "Telehealth",
        slug: "tele-health",
        description:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam sunt impedit, saepe praesentium nisi aut quibusdam cumque non quo dolorem pariatur officia repellat? Deserunt vitae doloribus mollitia, optio explicabo atque.",
      },
      {
        title: "Video prescription refill",
        slug: "tele-health",
        description:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam sunt impedit, saepe praesentium nisi aut quibusdam cumque non quo dolorem pariatur officia repellat? Deserunt vitae doloribus mollitia, optio explicabo atque.",
      },
      {
        title: "In person doctor visit",
        slug: "tele-health",
        description:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam sunt impedit, saepe praesentium nisi aut quibusdam cumque non quo dolorem pariatur officia repellat? Deserunt vitae doloribus mollitia, optio explicabo atque.",
      },
      {
        title: "UTI consult",
        slug: "tele-health",
        description:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam sunt impedit, saepe praesentium nisi aut quibusdam cumque non quo dolorem pariatur officia repellat? Deserunt vitae doloribus mollitia, optio explicabo atque.",
      },
    ],
  },
  {
    title: "Specialists",
    services: [
      {
        title: "Telehealth",
        slug: "tele-health",
        description:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam sunt impedit, saepe praesentium nisi aut quibusdam cumque non quo dolorem pariatur officia repellat? Deserunt vitae doloribus mollitia, optio explicabo atque.",
      },
      {
        title: "Video prescription refill",
        slug: "tele-health",
        description:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam sunt impedit, saepe praesentium nisi aut quibusdam cumque non quo dolorem pariatur officia repellat? Deserunt vitae doloribus mollitia, optio explicabo atque.",
      },
      {
        title: "In person doctor visit",
        slug: "tele-health",
        description:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam sunt impedit, saepe praesentium nisi aut quibusdam cumque non quo dolorem pariatur officia repellat? Deserunt vitae doloribus mollitia, optio explicabo atque.",
      },
      {
        title: "UTI consult",
        slug: "tele-health",
        description:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam sunt impedit, saepe praesentium nisi aut quibusdam cumque non quo dolorem pariatur officia repellat? Deserunt vitae doloribus mollitia, optio explicabo atque.",
      },
    ],
  },
  {
    title: "Symptoms",
    services: [
      {
        title: "Telehealth",
        slug: "tele-health",
        description:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam sunt impedit, saepe praesentium nisi aut quibusdam cumque non quo dolorem pariatur officia repellat? Deserunt vitae doloribus mollitia, optio explicabo atque.",
      },
      {
        title: "Video prescription refill",
        slug: "tele-health",
        description:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam sunt impedit, saepe praesentium nisi aut quibusdam cumque non quo dolorem pariatur officia repellat? Deserunt vitae doloribus mollitia, optio explicabo atque.",
      },
      {
        title: "In person doctor visit",
        slug: "tele-health",
        description:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam sunt impedit, saepe praesentium nisi aut quibusdam cumque non quo dolorem pariatur officia repellat? Deserunt vitae doloribus mollitia, optio explicabo atque.",
      },
      {
        title: "UTI consult",
        slug: "tele-health",
        description:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam sunt impedit, saepe praesentium nisi aut quibusdam cumque non quo dolorem pariatur officia repellat? Deserunt vitae doloribus mollitia, optio explicabo atque.",
      },
    ],
  },
];

export default function MegaMenu() {
  const isMobile = useIsMobile();

  return (
    <NavigationMenu viewport={isMobile}>
      <NavigationMenuList className="flex-wrap">
        {megaMenu.map((item, i) => {
          return (
            <NavigationMenuItem className="mr-4" key={i}>
              <NavigationMenuTrigger>{item.title}</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-2 sm:w-[400px] md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                  {item.services.map((component) => (
                    <ListItem
                      key={component.title}
                      title={component.title}
                      href={`/services${component.slug}`}
                    >
                      {component.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href}>
          <div className="text-sm leading-none font-medium">{title}</div>
          <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}
