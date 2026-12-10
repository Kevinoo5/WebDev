<script>
export default {
  name: "Post",
  props: {
    post: { type: Object, required: true },
  },
  computed: {
    formattedDate() {
      return new Date(this.post.created_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    },
  },
};
</script>

<template>
  <router-link class="post" :to="'/apost/' + post.id">
    <div class="post-date">{{ formattedDate }}</div>
    <p class="post-body">{{ post.body }}</p>
  </router-link>
</template>
