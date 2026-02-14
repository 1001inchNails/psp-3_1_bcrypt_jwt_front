<!-- this will protect all pages under this folder  -->
<script lang="ts">

  import { onMount } from 'svelte';
  import { apiRequest } from '$lib/api';

  // token validation request on mount
  // redirects to login if theres no token
  onMount(async () => {
    await apiRequest("validation/token", "GET");
  });

</script>

<slot />