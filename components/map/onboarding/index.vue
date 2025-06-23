<script lang="ts">
import { h } from "vue";

export default defineNuxtComponent({
  data() {
    return {
      msg: "hello",
    };
  },
  render() {
    return h("div", this.msg);
  },
});
</script>
