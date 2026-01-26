import ROUTES from "@/constants/route";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import TagCard from "../cards/TagCard";

const hotQuestions = [
  { _id: "1", title: "How to create the custom hook in react" },
  { _id: "2", title: "How to use React Query?" },
  { _id: "3", title: "How to use Redux Toolkit?" },
  { _id: "4", title: "How to use React Router?" },
  { _id: "5", title: "How to use React Context?" },
];

const popularTags = [
  { _id: "1", name: "react", questions: 100 },
  { _id: "2", name: "javascript", questions: 100 },
  { _id: "3", name: "typescript", questions: 100 },
  { _id: "4", name: "nextjs", questions: 100 },
  { _id: "5", name: "react-query", questions: 100 },
  //   { _id: "5", name: "query", questions: 100 },
  //   { _id: "6", name: "hooks", questions: 100 },
  //   { _id: "7", name: "react", questions: 100 },
  //   { _id: "8", name: "redux", questions: 100 },
  //   { _id: "9", name: "query", questions: 100 },
  //   { _id: "10", name: "hooks", questions: 100 },
];

const RightSidebar = () => {
  return (
    <section
      className="pt-36 custom-scrollbar background-light900_dark200 
    light-border sticky right-0 top-0 h-screen bg-auth-dark flex flex-col justify-between overflow-y-auto
    border-l p-6 shadow-light-300 dark:shadow-none max-sm:hidden lg:w-66.5"
    >
      <div>
        <h3 className="h3-bold light:text-dark200_light900 dark:text-white ">
          Top Question
        </h3>

        <div className="mt-7 flex w-full flex-col gap-7.5 ">
          {hotQuestions.map(({ _id, title }) => (
            <Link
              key={_id}
              href={ROUTES.PROFILE(_id)}
              className="flex cursor-pointer items-center
            justify-between gap-7 "
            >
              <p className="body-medium light:text-dark500_light700 dark:text-white">
                {title}
              </p>
              <Image
                src="/icons/chevron-right.svg"
                alt="Chevron"
                width={20}
                height={20}
                className="invert-colors"
              />
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-16">
          <h3 className="h3-bold ">Popular Tags</h3>
          <div className="mt-7 flex flex-col gap-4">
            {popularTags.map(({ _id, name, questions }) => (
              <TagCard
                _id={_id}
                name={name}
                question={questions}
                showCount={true}
                compact={true}
                key={_id}
              >
              </TagCard>
            ))} 
          </div>
      </div>
    </section>
  );
};

export default RightSidebar;
