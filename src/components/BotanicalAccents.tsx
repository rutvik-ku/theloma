import React from 'react';

interface BotanicalProps {
  className?: string;
}

export const BotanicalBranchLeft: React.FC<BotanicalProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 340"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M-12 315C28 245 70 165 118 42"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <path
      d="M24 252C18 214 40 186 72 192C58 220 42 240 24 252Z"
      stroke="currentColor"
      strokeWidth="1"
    />
    <path
      d="M52 200C86 198 118 214 134 242C98 238 72 224 52 200Z"
      stroke="currentColor"
      strokeWidth="1"
    />
    <path
      d="M66 168C58 130 78 96 112 96C100 128 84 152 66 168Z"
      stroke="currentColor"
      strokeWidth="1"
    />
    <path
      d="M89 116C124 114 150 130 166 154C134 152 108 138 89 116Z"
      stroke="currentColor"
      strokeWidth="1"
    />
    <path
      d="M110 62C108 38 122 18 144 12C142 36 128 54 110 62Z"
      stroke="currentColor"
      strokeWidth="1"
    />
  </svg>
);

export const BotanicalBranchRight: React.FC<BotanicalProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 200 320"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M210 290C160 225 112 145 58 28"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <path
      d="M158 218C124 218 96 232 82 260C114 256 140 242 158 218Z"
      stroke="currentColor"
      strokeWidth="1"
    />
    <path
      d="M126 168C136 132 118 100 84 96C94 128 108 150 126 168Z"
      stroke="currentColor"
      strokeWidth="1"
    />
    <path
      d="M104 124C70 126 42 142 28 170C62 164 88 150 104 124Z"
      stroke="currentColor"
      strokeWidth="1"
    />
    <path
      d="M78 72C82 46 66 24 44 16C48 40 60 60 78 72Z"
      stroke="currentColor"
      strokeWidth="1"
    />
  </svg>
);

export const BotanicalLeafHalo: React.FC<BotanicalProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 220 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <circle cx="110" cy="110" r="96" stroke="currentColor" strokeWidth="0.9" strokeDasharray="4 8" />
    <path
      d="M74 152C72 114 96 72 148 62C146 112 116 142 74 152Z"
      stroke="currentColor"
      strokeWidth="0.95"
    />
    <path d="M74 152C98 122 122 92 148 62" stroke="currentColor" strokeWidth="0.8" />
  </svg>
);
