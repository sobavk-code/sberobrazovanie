"use client";

import type { MouseEvent, ReactNode } from "react";
import type { YMGoalNamesEnum } from "@/lib/YandexMetrics/constants";

type YmButtonBaseProps = {
  className?: string;
  children: ReactNode;
  goalName?: YMGoalNamesEnum;
  goalPayload?: object;
  onClick?: (e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
};

export type YmButtonAnchorProps = YmButtonBaseProps & {
  variant?: "anchor";
  href: string;
  target?: string;
  rel?: string;
};

export type YmButtonNativeProps = YmButtonBaseProps & {
  variant: "button";
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

export type YmButtonProps = YmButtonAnchorProps | YmButtonNativeProps;

export function YmButton(props: YmButtonProps) {
  const { className, children, onClick } = props;

  if (props.variant === "button") {
    return (
      <button
        type={props.type ?? "button"}
        className={className}
        disabled={props.disabled}
        onClick={onClick}
      >
        {children}
      </button>
    );
  }

  return (
    <a
      href={props.href}
      className={className}
      target={props.target}
      rel={props.rel}
      onClick={onClick}
    >
      {children}
    </a>
  );
}
