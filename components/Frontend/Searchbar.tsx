import { MagnifyingGlassCircleIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import React from "react";

export default function Searchbar() {
  return (
    <form className="max-w-md mx-auto">
      <label
        htmlFor="search"
        className="block mb-2.5 text-sm font-medium text-heading sr-only "
      >
        Search
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
          <MagnifyingGlassIcon className="w-6 h-4 text-body"/>
          
        </div>
        <input
          type="search"
          id="search"
          className="block w-full p-3 ps-10 text-sm text-gray-900 
          border border-gray-300 rounded-full bg-gray-50 
          focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-650 
          dark:border-gray-600 dark:placeholder-gray-400 
          dark:text-white dark:focus:ring-blue-500 
          dark:focus:border-blue-500"
          placeholder="Search"
          required
        />
        <button
          type="button"
          className="absolute end-1.5 bottom-1.5 text-white bg-blue-600 hover:bg-brand-strong box-border border border-transparent focus:ring-6 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-full text-xs px-3 py-1.5 focus:outline-none"
        >
          Search
        </button>
      </div>
    </form>
  );
}
