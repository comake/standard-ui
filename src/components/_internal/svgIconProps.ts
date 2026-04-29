import type {
  SvgExternalIconProps,
  SvgIconProps,
  SvgSupportedIconProps,
} from "../SvgIcon";

export type IconLike =
  | SvgSupportedIconProps["icon"]
  | SvgExternalIconProps["ExternalIcon"];

export function toSvgIconProps(icon: IconLike): SvgIconProps {
  return (
    typeof icon === "string" ? { icon } : { ExternalIcon: icon }
  ) as SvgIconProps;
}
