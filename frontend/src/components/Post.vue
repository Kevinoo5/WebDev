<script>
export default {
  name: "Post",
  props: {
    post: { type: Object, required: true },
  },
  computed: {
    // "Dec 2, 2022" nagu Figure 2-l
    /*
      formattedDate() {
        return new Date(this.post.date).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        });
      },
    */
  },//<div class="post-date">{{ formattedDate }}</div>
};
</script>

<template>
  <router-link class="post" :to="'/apost/' + post.id">
    
    <p class="post-body">{{ post.body }}</p>
  </router-link>
</template>
