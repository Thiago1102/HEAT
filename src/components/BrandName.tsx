import { Fragment } from "react";
import { Star } from "lucide-react";
import { clubData } from "../config/clubData";

type BrandNameProps = {
  className?: string;
};

export default function BrandName({ className = "" }: BrandNameProps) {
  return (
    <span aria-label={clubData.name} className={`font-brand inline-flex items-center gap-[0.3em] uppercase leading-none ${className}`}>
      {clubData.name.split("").map((letter, i) => (
        <Fragment key={i}>
          {i > 0 && <Star aria-hidden="true" className="h-[0.4em] w-[0.4em] shrink-0 fill-current" />}
          <span aria-hidden="true">{letter}</span>
        </Fragment>
      ))}
    </span>
  );
}
