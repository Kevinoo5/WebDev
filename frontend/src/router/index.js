import { createRouter, createWebHistory } from "vue-router";
import AllPosts from "../views/AllPosts.vue";
import APost from "../views/APost.vue";
import AddPost from "../views/AddPost.vue";
import Login from "../views/Login.vue";
import SignUp from "../views/SignUp.vue";
import Contact from "../views/Contact.vue";

const routes = [
  {
    path: "/",
    name: "AllPosts",
    component: AllPosts,
    meta: { requiresAuth: true },
  },
  {
    path: "/allposts",
    redirect: "/",
  },
  {
    path: "/apost/:id",
    name: "APost",
    component: APost,
    meta: { requiresAuth: true },
  },
  {
    path: "/addpost",
    name: "AddPost",
    component: AddPost,
    meta: { requiresAuth: true },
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
  {
    path: "/contact",
    name: "Contact",
    component: Contact,
  },
  {
    path: "/:catchAll(.*)",
    redirect: "/",
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

router.beforeEach(async (to) => {
  if (to.meta.requiresAuth) {
    try {
      const res = await fetch("http://localhost:3000/auth/authenticate", {
        credentials: "include",
      });
      const data = await res.json();
      if (!data.authenticated) return "/login";
    } catch (err) {
      return "/login";
    }
  }
});

export default router;
