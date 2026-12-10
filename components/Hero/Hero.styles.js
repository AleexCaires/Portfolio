import styled, { keyframes } from "styled-components";
import { AiOutlineDown } from "react-icons/ai";
import { FiGithub, FiCodepen, FiLinkedin, FiTwitter } from "react-icons/fi";
import { Container } from "../Container/Container";
import { breakpoints } from "../../theme/breakpoints";
import media from "styled-media-query";

export const animation = keyframes`

0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-30px);
  }
  60% {
    transform: translateY(-15px);
  }

`;

const glowDrift = keyframes`
  0% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  33% {
    transform: translate3d(12%, 8%, 0) scale(1.15);
  }
  66% {
    transform: translate3d(-8%, 12%, 0) scale(0.92);
  }
  100% {
    transform: translate3d(0, 0, 0) scale(1);
  }
`;

const glowDriftAlt = keyframes`
  0% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  50% {
    transform: translate3d(-14%, -9%, 0) scale(1.2);
  }
  100% {
    transform: translate3d(0, 0, 0) scale(1);
  }
`;

export const HeroSection = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  min-height: calc(100vh - 64px);
  padding: 32px 0 48px;
  overflow: hidden;

  @media (min-width: 768px) {
    min-height: calc(100vh - 78px);
    padding: 40px 0 56px;
  }
`;

export const HeroBackdrop = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 62%, transparent 100%);
  mask-image: linear-gradient(to bottom, #000 0%, #000 62%, transparent 100%);

  &:before,
  &:after {
    content: "";
    position: absolute;
    inset: -20%;
    pointer-events: none;
    will-change: transform;
  }

  &:before {
    background: radial-gradient(circle at 25% 30%, rgba(255, 143, 61, 0.3), transparent 24%), radial-gradient(circle at 70% 75%, rgba(255, 143, 61, 0.14), transparent 22%);
    animation: ${glowDrift} 14s ease-in-out infinite;
  }

  &:after {
    background: radial-gradient(circle at 72% 28%, rgba(56, 119, 170, 0.32), transparent 24%), radial-gradient(circle at 35% 80%, rgba(56, 119, 170, 0.16), transparent 20%);
    animation: ${glowDriftAlt} 18s ease-in-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    &:before,
    &:after {
      animation: none;
    }
  }
`;

const codeScroll = keyframes`
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(0, -50%, 0);
  }
`;

export const HeroCode = styled.div`
  position: absolute;
  top: 0;
  right: 2%;
  width: min(520px, 40%);
  height: 100%;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 18%, #000 78%, transparent 100%), linear-gradient(to right, transparent 0%, #000 45%);
  -webkit-mask-composite: source-in;
  mask-image: linear-gradient(to bottom, transparent 0%, #000 18%, #000 78%, transparent 100%), linear-gradient(to right, transparent 0%, #000 45%);
  mask-composite: intersect;
  opacity: 0.42;

  pre {
    margin: 0;
    font-family: "SFMono-Regular", "JetBrains Mono", Menlo, Consolas, monospace;
    font-size: 14px;
    line-height: 1.9;
    color: ${(p) => p.theme.color.textMuted};
    white-space: pre;
    animation: ${codeScroll} 40s linear infinite;
    will-change: transform;
  }

  .kw {
    color: ${(p) => p.theme.color.primaryColor};
  }
  .str {
    color: #7fb6e3;
  }
  .cm {
    color: #4f6b85;
  }

  @media only screen and (max-width: 767px) {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    pre {
      animation: none;
    }
  }
`;
const gridPan = keyframes`
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(64px, 64px, 0);
  }
`;

export const HeroGrid = styled.div`
  position: absolute;
  inset: -64px;
  pointer-events: none;
  background-image: linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px);
  background-size: 64px 64px;
  -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 45%, #000 30%, transparent 100%);
  mask-image: radial-gradient(ellipse 70% 60% at 50% 45%, #000 30%, transparent 100%);
  animation: ${gridPan} 10s linear infinite;
  will-change: transform;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const HeroContent = styled(Container)`
  display: flex;
  position: relative;
  z-index: 1;
  width: 100%;
  padding-top: 0 !important;
  padding-bottom: 0 !important;

  @media only screen and (max-width: 767px) {
    justify-content: center;
  }
`;

export const HeroLine = styled.div`
  border-left: 1px solid rgba(255, 143, 61, 0.45);
  margin: 0 20px 0 0;

  @media only screen and (max-width: 767px) {
    display: none;
  }
`;
export const HeroText = styled.div`
  display: flex;
  flex-direction: column;
  max-width: 980px;
  margin-top: 36px;
  margin-right: 15px;
  text-align: center;
  align-items: center;

  @media only screen and (max-width: 767px) {
    margin-right: 0;
  }

  @media only screen and (min-width: 768px) {
    margin-top: 10vh;
    margin-right: 40px;
    text-align: left;
    align-items: flex-start;
  }
  @media only screen and (min-width: 992px) {
    margin-top: 8vh;
    margin-right: 80px;
  }
`;

export const HeroTitle = styled.p`
  font-size: 0.92rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${(p) => p.theme.color.primaryColor};
  margin-bottom: 12px;

  @media only screen and (min-width: 768px) {
    font-size: 1rem;
  }
`;

export const HeroName = styled.p`
  font-size: clamp(3.5rem, 12vw, 7rem);
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.07em;
  font-family: "Syne", sans-serif;
  color: ${(p) => p.theme.color.textPrimary};
  margin-top: 0;
  margin-bottom: 24px;

  @media only screen and (min-width: 768px) {
    margin-top: -10px;
  }
`;

export const HeroDescription = styled.p`
  font-size: clamp(1.5rem, 4vw, 2.8rem);
  font-weight: 600;
  line-height: 1.18;
  color: ${(p) => p.theme.color.textPrimary};
  margin: 0 0 20px;
  max-width: 30ch;

  @media only screen and (min-width: 768px) {
    max-width: 100%;
  }
`;

export const HeroWord = styled.p`
  max-width: 62ch;
  font-size: 1.05rem;
  font-weight: 500;
  line-height: 1.8;
  margin-top: 0;
  color: ${(p) => p.theme.color.textMuted};

  @media only screen and (min-width: 768px) {
    font-size: 1.14rem;
  }
`;

export const HeroMeta = styled.p`
  margin: 0 0 28px;
  color: ${(p) => p.theme.color.textPrimary};
  font-weight: 600;
`;

export const HeroActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;

  @media only screen and (min-width: 768px) {
    flex-direction: row;
    align-items: center;
    width: auto;
  }
`;

export const HeroPrimaryLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  padding: 14px 22px;
  border-radius: 999px;
  background: ${(p) => p.theme.color.primaryColor};
  color: ${(p) => p.theme.color.mainBG};
  font-weight: 800;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 30px rgba(255, 143, 61, 0.26);
  }

  @media only screen and (min-width: 768px) {
    width: auto;
    min-width: 210px;
  }
`;

export const HeroSecondaryLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  padding: 14px 22px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.04);
  color: ${(p) => p.theme.color.textPrimary};
  font-weight: 700;
  transition:
    border-color 0.2s ease,
    transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: rgba(255, 143, 61, 0.4);
  }

  @media only screen and (min-width: 768px) {
    width: auto;
    min-width: 210px;
  }
`;

export const ScrollButton = styled(AiOutlineDown).attrs({ as: "a" })`
  margin: 0 auto;
  display: inline-flex;
  flex-direction: row;
  text-align: center;
  color: ${(p) => p.theme.color.primaryColor};
  width: 40px;
  height: 45px;
  cursor: pointer;
`;

const iconIn = keyframes`
  from {
    opacity: 0;
    transform: translate3d(24px, 0, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`;

const iconFloat = keyframes`
  0%, 70%, 100% {
    transform: translate3d(0, 0, 0);
  }
  80% {
    transform: translate3d(0, -5px, 0);
  }
  90% {
    transform: translate3d(0, 1px, 0);
  }
`;

const lineGrow = keyframes`
  from {
    transform: scaleY(0);
  }
  to {
    transform: scaleY(1);
  }
`;

export const Sidebar = styled.div`
  width: 48px;
  position: absolute;
  right: 20px;
  bottom: 26px;
  flex-direction: column;
  align-items: flex-start;
  color: ${(p) => p.theme.color.primaryColor};
  z-index: 2;

  @media only screen and (min-width: 992px) {
    right: 34px;
    bottom: 34px;
  }

  @media only screen and (max-width: 768px) {
    display: none;
  }
`;

export const SidebarIcons = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  margin: 0;
  padding: 0;

  span {
    border: 1px solid rgba(255, 143, 61, 0.35);
    height: 150px;
    transform-origin: top;
    animation: ${lineGrow} 0.8s ease-out 1.2s backwards;
  }

  a:nth-of-type(1) {
    --delay: 0.4s;
  }
  a:nth-of-type(2) {
    --delay: 0.55s;
  }
  a:nth-of-type(3) {
    --delay: 0.7s;
  }
  a:nth-of-type(4) {
    --delay: 0.85s;
  }

  @media (prefers-reduced-motion: reduce) {
    span,
    a,
    a svg {
      animation: none !important;
    }
  }
`;

export const SidebarLink = styled.a`
  display: block;
  color: inherit;
  animation: ${iconIn} 0.5s ease-out var(--delay, 0.4s) backwards;
  transition:
    color 0.2s ease,
    transform 0.2s ease,
    filter 0.2s ease;

  svg {
    animation: ${iconFloat} 6s ease-in-out calc(var(--delay, 0.4s) + 1.5s) infinite;
  }

  &:hover,
  &:focus-visible {
    color: ${(p) => p.theme.color.textPrimary};
    transform: translate3d(-4px, 0, 0) scale(1.12);
    filter: drop-shadow(0 0 8px rgba(255, 143, 61, 0.65));
  }
`;

export const GitIcon = styled(FiGithub)`
  width: 25px;
  height: 25px;
  margin-bottom: 15px;
  cursor: pointer;
`;
export const CodePenIcon = styled(FiCodepen)`
  width: 25px;
  height: 25px;
  margin-bottom: 15px;
  cursor: pointer;
`;
export const LinkedInIcon = styled(FiLinkedin)`
  width: 25px;
  height: 25px;
  margin-bottom: 15px;
  cursor: pointer;
`;
export const TwitterIcon = styled(FiTwitter)`
  width: 25px;
  height: 25px;
  margin-bottom: 15px;
  cursor: pointer;
`;

export const ScrollDownButton = styled.div`
  display: flex;
  align-items: center;
  height: 100%;
  margin-top: 42px;
  animation: ${animation} 3s linear infinite;
  position: relative;
  z-index: 1;

  ${media.greaterThan(breakpoints.small())`
        margin-top: 24px;
    `}
`;
