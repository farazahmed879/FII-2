"use client";
import Image from "next/image";
import CustomImage from "./CustomImage";
import Link from "next/link";
import Style from "@/styles/style.module.css";
import { CONSTANTS } from "@/JSONData";
import useWindowDimensions from "@/hooks/useWindowDimensions";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const DesktopNav = ({ width }: any) => {
  return (
    <nav
      className={`navbar navbar-expand-lg navbar-dark ${Style.backGroundColor} pt-3 pb-3 desktop-navbar`}
    >
      <div className={width < 1200 ? "container-fluid" : "container"}>
        <Link className="navbar-brand text-left" href="/">
          <Image
            src={"/icons/Logos.svg"}
            height={width < 1094 ? 30 : 40}
            width={width < 1094 ? 280 : 373.68}
            quality={100}
            alt="PIF Logo"
            className="pif-logo"
          />
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className="collapse navbar-collapse justify-content-start"
          id="navbarNav"
        >
          <ul
            className="navbar-nav d-flex align-items-center"
            style={{ fontSize: width < 1094 ? "small" : "medium" }}
          >
            <li className="nav-item">
              <span className="nav-link ps-4 pe-4" style={{ color: "#3C3F36" }}>
                |
              </span>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/about">
                <span>About</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/methodology">
                <span>Methodology</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link aims-form__ancho"
                href="/#futureOfWorkSection"
              >
                <span>Global Future of Work</span>
              </Link>
            </li>
          </ul>
        </div>
        <Image
          src={"/images/logo-fii-color.png"}
          height={width < 1094 ? 30 : 40}
          width={width < 1094 ? 160 : 209.43}
          quality={100}
          alt="FII Logo"
          className="ms-4 fii-logo"
        />
      </div>
    </nav>
  );
};

const MobileNav = ({ width = 0 }: { width: number }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const body = document.querySelector("body");
    if (body) {
      if (isOpen) {
        body.classList.add("menu-open");
      } else {
        body.classList.remove("menu-open");
      }
    }
  }, [isOpen]);

  return (
    <nav
      className={`navbar navbar-expand-xl navbar-dark ${Style.backGroundColor} pt-3 pb-3 mobile-navbar`}
    >
      <div className={"container"}>
        <Link
          className="navbar-brand"
          href="/"
          style={{ maxWidth: width < 355 ? "70%" : "75%" }}
        >
          <Image
            src={"/icons/Logo.svg"}
            height={40}
            width={291.61}
            quality={100}
            alt="PIF Logo"
            className="pif-logo"
            style={{ maxWidth: "100%" }}
          />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="24" height="24" rx="8" fill="#005645" />
              <rect
                x="6.96094"
                y="6.03845"
                width="15.6651"
                height="1.30543"
                rx="0.652713"
                transform="rotate(45 6.96094 6.03845)"
                fill="#91C648"
              />
              <rect
                x="5.96094"
                y="17.0385"
                width="15.6651"
                height="1.30543"
                rx="0.652713"
                transform="rotate(-45 5.96094 17.0385)"
                fill="#91C648"
              />
            </svg>
          ) : (
            <svg
              width="40"
              height="12"
              viewBox="0 0 40 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="8" y="10" width="32" height="2" rx="1" fill="#91C648" />
              <rect width="40" height="2" rx="1" fill="#91C648" />
            </svg>
          )}
        </button>
        <div
          className={`collapse navbar-collapse justify-content-end ${
            isOpen ? "show" : ""
          } `}
          id="navbarNav"
        >
          <ul className="navbar-nav d-flex align-items-end">
            <li className="nav-item">
              <Link
                className={`nav-link ${pathname === "/" ? "active" : ""}`}
                href="/"
              >
                {width > 739 ? (
                  <h5>Home</h5>
                ) : width > 666 ? (
                  <h4>Home</h4>
                ) : (
                  <h1>Home</h1>
                )}
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${pathname === "/about" ? "active" : ""}`}
                href="/about"
              >
                {width > 739 ? (
                  <h5>About</h5>
                ) : width > 666 ? (
                  <h4>About</h4>
                ) : (
                  <h1>About</h1>
                )}
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${
                  pathname === "/methodology" ? "active" : ""
                }`}
                href="/methodology"
              >
                {width > 739 ? (
                  <h5>Methodology</h5>
                ) : width > 666 ? (
                  <h4>Methodology</h4>
                ) : (
                  <h1>Methodology</h1>
                )}
              </Link>
            </li>
            <li className="nav-item">
              <a
                className={`nav-link text-end ${
                  pathname === "/future-of-work" ? "active" : ""
                }`}
                href="/#futureOfWorkSection"
                onClick={() => setIsOpen(!isOpen)}
              >
                {width > 739 ? (
                  <h5>Global Future of Work</h5>
                ) : width > 666 ? (
                  <h4>Global Future of Work</h4>
                ) : (
                  <h1>Global Future of Work</h1>
                )}
              </a>
            </li>

            <hr style={{ color: "white", width: "100%" }}></hr>
            {/* <li className="nav-item mt-4">
              <Image
                src={"/images/logo-pif.png"}
                height={80}
                width={166.39}
				quality={100}
                alt="FII Logo"
                className="ms-4 fii-logo"
              />
            </li> */}
            <li className="nav-item mt-4">
              <Image
                style={{ marginTop: width < 2000 ? 10 : 0 }}
                src={"/images/logo-fii-color.png"}
                height={48}
                width={251.32}
                quality={100}
                alt="FII Logo"
                className="ms-4 fii-logo"
              />
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default function Header() {
  const { width } = useWindowDimensions();

  return (
    <header style={{ position: "fixed", width: "100%", zIndex: 15 }}>
      {width && width < 992 ? (
        <MobileNav width={width} />
      ) : (
        <DesktopNav width={width} />
      )}
    </header>
  );
}
