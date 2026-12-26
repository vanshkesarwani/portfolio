import React from "react";

interface IconProps {
  size?: number;
  className?: string;
}

export function GithubIcon({ size = 18, className = "" }: IconProps) {
  return (
    <span
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {/* Resting monochrome outline */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-all duration-200 group-hover:opacity-0 group-hover:scale-75"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>

      {/* Hover actual filled GitHub Octocat mark */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="#FFFFFF"
        className="absolute inset-0 opacity-0 scale-75 transition-all duration-200 group-hover:opacity-100 group-hover:scale-110"
      >
        <path d="M12 1.27a11 11 0 0 0-3.48 21.46c.55.1.73-.24.73-.53v-1.85c-3.03.66-3.67-1.45-3.67-1.45-.5-1.26-1.21-1.6-1.21-1.6-.99-.68.07-.67.07-.67 1.09.08 1.67 1.12 1.67 1.12.97 1.66 2.54 1.18 3.16.9.1-.7.38-1.18.69-1.45-2.42-.27-4.96-1.21-4.96-5.38 0-1.19.42-2.16 1.12-2.92-.11-.28-.49-1.39.11-2.89 0 0 .92-.29 3 1.12a10.4 10.4 0 0 1 5.46 0c2.08-1.41 3-1.12 3-1.12.6 1.5.22 2.61.11 2.89.7.76 1.12 1.73 1.12 2.92 0 4.18-2.55 5.1-4.98 5.37.39.34.74 1.01.74 2.04v3.02c0 .29.19.63.74.53A11 11 0 0 0 12 1.27Z" />
      </svg>
    </span>
  );
}

export function LinkedinIcon({ size = 18, className = "" }: IconProps) {
  return (
    <span
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {/* Resting monochrome outline */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-all duration-200 group-hover:opacity-0 group-hover:scale-75"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>

      {/* Hover actual LinkedIn #0A66C2 brand badge */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        className="absolute inset-0 opacity-0 scale-75 transition-all duration-200 group-hover:opacity-100 group-hover:scale-110"
      >
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
        <path
          d="M7.5 10.2v7.3H5.1v-7.3h2.4Zm.15-2.45a1.38 1.38 0 1 1-2.76 0 1.38 1.38 0 0 1 2.76 0ZM18.9 13.45v4.05h-2.4v-3.78c0-.95-.34-1.6-1.19-1.6-.65 0-1.03.44-1.2.86-.06.15-.08.36-.08.58v3.94h-2.4s.03-6.4 0-7.3h2.4v1.03c.32-.49.89-1.19 2.17-1.19 1.58 0 2.7 1.03 2.7 3.41Z"
          fill="#FFFFFF"
        />
      </svg>
    </span>
  );
}

export function GmailHoverIcon({ size = 18, className = "" }: IconProps) {
  return (
    <span
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {/* Resting monochrome mail outline */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-all duration-200 group-hover:opacity-0 group-hover:scale-75"
      >
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>

      {/* Hover actual Google Gmail multi-color M mark */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        className="absolute inset-0 opacity-0 scale-75 transition-all duration-200 group-hover:opacity-100 group-hover:scale-110"
      >
        <path
          d="M2.5 18.5V9.1l4.3 3.2v6.7H3.6c-.6 0-1.1-.5-1.1-1.1Z"
          fill="#4285F4"
        />
        <path
          d="M17.2 19v-6.7l4.3-3.2v9.4c0 .6-.5 1.1-1.1 1.1h-3.2V19Z"
          fill="#34A853"
        />
        <path
          d="M17.2 12.3V6.5L12 10.4 6.8 6.5v5.8l5.2 3.9 5.2-3.9Z"
          fill="#EA4335"
        />
        <path
          d="M21.5 9.1V7.2c0-1.4-1.6-2.2-2.7-1.4l-1.6 1.2v5.3l4.3-3.2Z"
          fill="#FBBC05"
        />
        <path
          d="M2.5 9.1V7.2c0-1.4 1.6-2.2 2.7-1.4l1.6 1.2v5.3L2.5 9.1Z"
          fill="#C5221F"
        />
      </svg>
    </span>
  );
}
