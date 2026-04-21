<template>
  <div>
    <h1>🛒 E-commerce Vue</h1>

    <!-- PRODUTOS -->
    <div class="grid">
      <ProductCard
        v-for="p in products"
        :key="p.id"
        :product="p"
        @add-to-cart="addToCart"
      />
    </div>

    <!-- CARRINHO -->
    <div class="cart">
      <h2>Carrinho</h2>

      <p>Total de itens: {{ cart.getTotalItems() }}</p>
      <p>Preço final: R$ {{ cart.getTotalPrice() }}</p>

      <ul>
        <li v-for="item in cart.items" :key="item.product.id">
          {{ item.product.name }} x {{ item.quantity }}

          <button @click="remove(item.product)">Remover</button>
        </li>
      </ul>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import ProductCard from "./components/ProductCard.vue";
import type { Product } from "./models/Product";
import { Cart } from "./models/Cart";

export default defineComponent({
  components: { ProductCard },

  data() {
    return {
      products: [] as Product[],
      cart: new Cart()
    };
  },

  created() {
    this.products = [
      {
        id: 1,
        name: "Notebook",
        price: 3500,
        category: { id: 1, title: "Eletrônicos" }
      },
      {
        id: 2,
        name: "Camisa",
        price: 80,
        category: { id: 2, title: "Roupas" }
      },
      {
        id: 3,
        name: "Mouse",
        price: 120,
        category: { id: 1, title: "Eletrônicos" }
      }
    ];
  },

  methods: {
    addToCart(product: Product) {
      this.cart.addItem(product);
    },

    remove(product: Product) {
      this.cart.removeItem(product);
    }
  }
});
</script>

<style>
.grid {
  display: flex;
  gap: 10px;
}

.cart {
  margin-top: 30px;
  border-top: 2px solid #000;
  padding-top: 10px;
}
</style>


