<template>
  <div class="card">
    <h3>{{ product.name }}</h3>
    <p>R$ {{ product.price }}</p>
    <small>{{ product.category.title }}</small>

    <button @click="add">
      Adicionar
    </button>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import type { PropType } from "vue";
import type { Product } from "../models/Product";

export default defineComponent({
  name: "ProductCard",

  props: {
    product: {
      type: Object as PropType<Product>,
      required: true
    }
  },

  methods: {
    add() {
      this.$emit("add-to-cart", this.product);
    }
  }
});
</script>

<style scoped>
.card {
  border: 1px solid #ccc;
  padding: 10px;
  border-radius: 8px;
  margin: 10px;
}
button {
  margin-top: 10px;
}
</style>