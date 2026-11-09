"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { FaDribbble, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Link from "next/link";
import siteMetadata from "@/utils/siteMetaData";

const Footer = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => console.log(data);
  console.log(errors);

  return (
    <footer className="mt-16 rounded-2xl bg-dark dark:bg-accentDark/90 m-2 sm:m-10 flex flex-col items-center text-light dark:text-dark">
      <h3 className="mt-16 font-medium dark:font-bold text-center capitalize text-2xl sm:text-3xl lg:text-4xl px-4">
        Interesting Stories | Updates | Guides
      </h3>

      <p className="mt-5 px-4 text-center w-full sm:w-3/5 font-light dark:font-medium text-sm sm:text-base">
        Subscribe to learn about new technology and updates. Join over 5000+
        members community to stay up to date with latest news.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-6 w-fit sm:min-w-[384px] flex items-stretch bg-light dark:bg-dark p-1 sm:p-2 rounded mx-4"
      >
        <input
          type="email"
          placeholder="Enter your email"
          aria-label="Email address"
          {...register("email", { required: true, maxLength: 80 })}
          className="w-full bg-transparent pl-2 sm:pl-0 text-dark dark:text-light focus:border-dark focus:ring-0 border-0 border-b mr-2 pb-1"
        />

        <input
          type="submit"
          className="bg-dark text-light dark:text-dark dark:bg-light cursor-pointer font-medium rounded px-3 sm:px-5 py-1"
        />
      </form>

      <div className="flex items-center gap-6 mt-8">
        <a
          href={siteMetadata.linkedin}
          className="shrink-0"
          aria-label="Reach out to me via LinkedIn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin
            size={24}
            aria-hidden="true"
            className="text-[#0076B2] hover:scale-125 transition-transform duration-200"
          />
        </a>

        <a
          href={siteMetadata.twitter}
          className="shrink-0"
          aria-label="Follow me on X"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaXTwitter
            size={24}
            aria-hidden="true"
            className="hover:scale-125 transition-transform duration-200"
          />
        </a>

        <a
          href={siteMetadata.github}
          className="shrink-0"
          aria-label="Check my profile on GitHub"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub
            size={24}
            aria-hidden="true"
            className="hover:scale-125 transition-transform duration-200"
          />
        </a>

        <a
          href={siteMetadata.dribbble}
          className="shrink-0 -ml-1"
          aria-label="Check my profile on Dribbble"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaDribbble
            size={24}
            aria-hidden="true"
            className="text-[#E74D89] hover:scale-125 transition-transform duration-200"
          />
        </a>
      </div>

      <div className="w-full mt-16 md:mt-24 relative font-medium border-t border-solid border-light py-6 px-8 flex flex-col md:flex-row items-center justify-between">
        <span className="text-center">
          &copy;2026 Jonny Ramen. All rights reserved.
        </span>

        <Link
          href="/sitemap.xml"
          className="text-center underline my-4 md:my-0"
        >
          sitemap.xml
        </Link>

        <div className="text-center">
          Made with &hearts; by{" "}
          <a
            href="https://jonathanperry.me"
            className="underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Jonny Ramen
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;