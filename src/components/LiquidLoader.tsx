/*
From Uiverse.io by ShaikhWahid99 - https://uiverse.io/ShaikhWahid99/warm-emu-89
MIT License, Copyright (c) ShaikhWahid99
*/

import { Briefcase } from 'lucide-react';
import './LiquidLoader.css';

export interface LiquidLoaderProps {
  isExiting?: boolean;
}

export default function LiquidLoader({ isExiting = false }: LiquidLoaderProps) {
  return (
    <div
      className={`portfolio-loader-overlay ${isExiting ? 'is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-busy={!isExiting}
      aria-label="Loading Rahul Prajapati portfolio"
    >
      <div className="portfolio-loader-card">
        <div className="portfolio-loader-emblem" aria-hidden="true">
          <Briefcase className="h-7 w-7 text-blue-300" />
        </div>

        <h1 className="portfolio-loader-title">RAHUL PRAJAPATI</h1>
        <p className="portfolio-loader-subtitle">Aspiring Business Development Associate</p>

        <div className="portfolio-liquid-loader">
          <div className="portfolio-loading-text" aria-hidden="true">
            Loading
            <span className="portfolio-loading-dot">.</span>
            <span className="portfolio-loading-dot">.</span>
            <span className="portfolio-loading-dot">.</span>
          </div>

          <div className="portfolio-loader-track" aria-hidden="true">
            <div className="portfolio-liquid-fill" />
          </div>
        </div>

        <span className="sr-only">
          Loading Rahul Prajapati Business Development portfolio.
        </span>
      </div>
    </div>
  );
}
