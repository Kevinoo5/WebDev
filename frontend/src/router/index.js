import { createRouter, createWebHistory } from "vue-router";
import AllPosts from "../views/AllPosts.vue";
import APost from "../views/APost.vue";
import AddPost from "../views/AddPost.vue";
import Login from "../views/Login.vue";
import SignUp from "../views/SignUp.vue";
import Contact from "@/views/Contact.vue";

const routes = [
  {
    path: "/",
    name: "AllPosts",
    component: () => import("../views/AllPosts.vue"),
  },
  {
    path: "/allposts",
    name: "AllPosts",
    component: AllPosts,
  },
  {
    path: "/apost/:id",
    name: "APost",
    component: APost,
  },
  {
    path: "/addpost",
    name: "AddPost",
    component: AddPost,
  },
  {
    path: "/contact",
    name: "Contact",
    component: Contact,
  },
  {
    //will route to AllPosts view if none of the previous routes apply
    path: "/:catchAll(.*)",
    name: "AllPosts",
    component: AllPosts,
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
  },
  {
    path: "/signup",
    name: "SignUp",
    component: SignUp,
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
