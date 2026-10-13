"use client";

import Link from "next/link";
import { Dropdown, Navbar } from "flowbite-react";

interface NavBarProps {}

export function TopNavBar(props: NavBarProps) {
  return (
    <Navbar fluid className="bg-black text-white">
      <Navbar.Brand as={Link} href="/#">
        <img src="/images/ts.png" className="mr-3 h-6 sm:h-9" alt="TSE Logo" />
        <span className="self-center whitespace-nowrap text-xl font-semibold text-white">
          TSE Advanced
        </span>
      </Navbar.Brand>
      <Navbar.Toggle />
      <Navbar.Collapse>
        <Navbar.Link
          as={Link}
          className="text-white hover:orange hover:font-bold"
          href="/host-event"
        >
          Events
        </Navbar.Link>
        <Navbar.Link
          as={Link}
          className="text-white hover:font-bold"
          href="/custom-action"
        >
          Custom Actions
        </Navbar.Link>
        <Navbar.Link as={Link} className="text-white hover:font-bold" href="/liveboards">
          Liveboards
        </Navbar.Link>
        {/*
        <Navbar.Link className={styles.navlink} href="/get-data">
          Data API
        </Navbar.Link>
        <Dropdown
          arrowIcon={true}
          inline
          label={"Style"}
          className="dark:text-white"
        >
          <Dropdown.Item
            onClick={() => {
              console.log("setting default");
              setStyle("default");
            }}
          >
            Default
          </Dropdown.Item>
          <Dropdown.Item
            onClick={() => {
              console.log("setting dark");
              setStyle("dark");
            }}
          >
            Dark
          </Dropdown.Item>
        </Dropdown>
        */}
      </Navbar.Collapse>
    </Navbar>
  );
}
