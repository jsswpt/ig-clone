import styles from "./styles.module.css";
import cn from "classnames";
import { createElement } from "react";

type AllowedTags = Pick<
  React.JSX.IntrinsicElements,
  | "p"
  | "span"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "q"
  | "blockquote"
  | "time"
  | "label"
  | "legend"
  | "div"
>;

type Variant =
  | "title-1"
  | "title-2"
  | "title-3"
  | "title-4"
  | "title-5"
  | "title-6"
  | "headline-1"
  | "headline-2"
  | "body-1"
  | "body-2"
  | "callout-1"
  | "callout-2"
  | "footnote-1"
  | "footnote-2"
  | "caption-1"
  | "caption-2"
  | "caption-3"
  | "caption-4";

export type TypographyProps<T extends keyof AllowedTags = "div"> = {
  tag?: T;
  variant?: Variant;
} & React.JSX.IntrinsicElements[T];

export const Typography = <T extends keyof AllowedTags = "div">({
  tag,
  variant = "body-1",
  ...rest
}: TypographyProps<T>) =>
  createElement(tag ?? "div", { ...rest, className: cn(styles[variant]) });
