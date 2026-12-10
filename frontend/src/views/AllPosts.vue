<template>
  <div class="home">
    <Header />
    <main class="main-layout">
      <div class="side"></div>

      <div class="center">
        <button class="button" @click="logout">Logout</button>

        <section class="posts" aria-label="Posts">
          <Post v-for="post in posts" :key="post.id" :post="post" />
          <p v-if="posts.length === 0">No posts yet.</p>
        </section>

        <div class="bottom-buttons">
          <button class="button" @click="$router.push('/addpost')">Add post</button>
          <button class="button" @click="deleteAll">Delete all</button>
        </div>
      </div>

      <div class="side"></div>
    </main>
    <Footer />
  </div>
</template>


<script>
import Header from "@/components/Header.vue";
import Footer from "@/components/Footer.vue";
import Post from "@/components/Post.vue";

const API = "http://localhost:3000";

export default {
  name: "HomeView",
  components: { Header, Footer, Post },
  data() {
    return { posts: [] };
  },
  methods: {
    async fetchPosts() {
      const res = await fetch(`${API}/api/posts`);//, { credentials: "include" }
      this.posts = await res.json();
    },
    async logout() {
      await fetch(`${API}/auth/logout`, { credentials: "include" });
      this.$router.push("/login");
    },
    async deleteAll() {
      await fetch(`${API}/api/posts`, {
        method: "DELETE",
        //credentials: "include",
      });
      this.posts = [];
    },
  },
  mounted() {
    this.fetchPosts(); // punkt a: postitused laetakse automaatselt
  },
};
</script>