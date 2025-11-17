"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Home() {
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");
  const [links, setLinks] = useState([]);

  async function createShortUrl() {
    if (!url || !name) {
      alert("Please fill in both fields");
      return;
    }

    try {
      const response = await fetch("/api/short", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ originalUrl: url, name }),
      });

      if (response.ok) {
        setUrl("");
        setName("");
        loadLinks();
      } else {
        alert("Failed to create short URL");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred");
    }
  }

  async function deleteLink(id) {
    if (!confirm("Are you sure you want to delete this link?")) {
      return;
    }

    try {
      const response = await fetch(`/api/links/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        // Remove the deleted link from state
        setLinks(links.filter((link) => link._id !== id));
      } else {
        alert("Failed to delete link");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred while deleting");
    }
  }

  async function loadLinks() {
    try {
      const res = await fetch("/api/links");
      const data = await res.json();
      setLinks(data);
    } catch (error) {
      console.error("Error loading links:", error);
    }
  }

  useEffect(() => {
    loadLinks();
  }, []);

   return (
    <div className="relative min-h-screen flex flex-col items-center justify-between p-6 md:p-10">
      <div className="absolute inset-0 bg-linear-to-r from-[#007bff] via-[#28a745] to-[#87ceeb] blur-[2px]"></div>
      <div className="absolute inset-0 bg-black/30"></div>

      <div className="relative z-10 w-full max-w-8xl flex flex-col md:flex-row items-center justify-between">
        
        {/* Left Side: Image */}
        <div className="w-full md:w-1/2 flex items-center justify-center mb-8 md:mb-0">
          <Image
            src="/background.png"
            alt="URL Shortener"
            width={700}
            height={700}
            className="rounded-lg w-full max-w-[450px] md:max-w-full"
          />
        </div>

        {/* Right Side: Form */}
        <div className="bg-white shadow-lg rounded-lg p-6 md:p-8 w-full max-w-md md:ml-8 relative">
          <h1 className="text-3xl font-bold mb-10">
            URL Shortener ✌️
            <Image
              src="/logo.png"
              alt="logo"
              width={50}
              height={50}
              className="absolute top-5 right-4 md:top-5 md:right-6"
            />
          </h1>

          <div className="mb-4">
            <label className="block font-semibold mb-2">Enter Name</label>
            <input
              type="text"
              placeholder="Enter Name"
              className="border p-2 w-full rounded"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <label className="block font-semibold mb-2">Enter URL Link</label>
            <input
              type="text"
              placeholder="Enter URL"
              className="border p-2 w-full rounded"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>

          <button
            onClick={createShortUrl}
            className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
          >
            Shorten
          </button>

          <h2 className="text-xl font-semibold mt-10">All Links</h2>

          <ul className="mt-4 space-y-2 w-full max-w-md">
            {links.map((link) => (
              <li
                key={link._id}
                className="border p-3 rounded bg-white shadow wrap-break-word"
              >
                <div className="font-bold">{link.name}</div>

                <a
                  className="text-blue-600 underline break-all"
                  href={`/${link.slug}`}
                  target="_blank"
                >
                  {typeof window !== "undefined" && window.location.host}/
                  {link.slug}
                </a>

                <div className="flex justify-end mt-2">
                  <button
                    onClick={() => deleteLink(link._id)}
                    className="hover:opacity-70 transition-opacity"
                    title="Delete link"
                  >
                    <Image
                      src="/delete.svg"
                      alt="delete"
                      width={30}
                      height={25}
                    />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="relative z-10 mt-10 w-full text-center text-white text-sm opacity-90">
        Made by 😘 <span className="font-semibold"> Dhananjay</span>
      </footer>
    </div>
  );
}