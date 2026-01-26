import { id } from "zod/v4/locales";

const ROUTES = {
    HOME:"/",
    SIGN_IN: "/sign-in",
    SIGN_UP: "/sign-up",
    PROFILE: (id:string) => `/profile/${id}`,
    COMMUNITY: "/community",
    COLLECTIONS: "/collections",
    JOBS: "/jobs",
    TAGS: (id:string) => `/tags/${id}`,
    ASK_QUESTION: "/ask-question",
};

export default ROUTES;
