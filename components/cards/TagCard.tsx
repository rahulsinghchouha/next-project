import ROUTES from "@/constants/route";
import Link from "next/link";
import React from "react";
import { Badge } from "../ui/badge";
import { getDeviconClassName } from "@/lib/utils";

interface Props {
  _id: string;
  name: string;
  question: number;
  showCount?: boolean;
  compact?: boolean;
}

const TagCard = ({ _id, name, question, showCount, compact }: Props) => {

    const iconClass = getDeviconClassName(name);

  return (
    <Link href={ROUTES.TAGS(_id)} className="flex justify-between gap-2">
      <Badge className="subtle-medium rounded-md border-none px-4 py-2 uppercase">
        <div className="flex-center space-x-2">
          <i className={`${iconClass} text-sm`}></i>
          <span>{name}</span>
        </div>
      </Badge>
      {showCount && <p className="small-medium ">{question}</p>}
    </Link>
  );
};

export default TagCard;
