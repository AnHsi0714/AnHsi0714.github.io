import type { AnchorHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { listReturnPath } from "../lib/listReturn";
import styles from "./TextLink.module.scss";

interface InternalTextLinkProps {
  to: string;
  href?: undefined;
  className?: string;
  children: ReactNode;
  /** 語意上等同「上一頁」的連結（如「回列表」）：若離開該目的地時有記錄過捲動位置就還原，
   * 而不是跳回頁首；目的地是列表頁時也會帶回離開時的篩選參數。技術上仍是一般的 PUSH 導覽，不影響瀏覽紀錄。 */
  restoreScroll?: boolean;
}

interface ExternalTextLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "href"> {
  to?: undefined;
  href: string;
  className?: string;
  children: ReactNode;
}

type TextLinkProps = InternalTextLinkProps | ExternalTextLinkProps;

export default function TextLink(props: TextLinkProps) {
  const classNames = [styles.link, props.className].filter(Boolean).join(" ");

  if (props.to !== undefined) {
    return (
      <Link
        to={props.restoreScroll ? listReturnPath(props.to) : props.to}
        state={props.restoreScroll ? { restoreScroll: true } : undefined}
        className={classNames}
      >
        {props.children}
      </Link>
    );
  }

  const { href, children, className: _className, to: _to, ...rest } = props;
  const isMailto = href.startsWith("mailto:");

  return (
    <a
      href={href}
      className={classNames}
      target={isMailto ? undefined : "_blank"}
      rel={isMailto ? undefined : "noreferrer"}
      {...rest}
    >
      {children}
    </a>
  );
}
