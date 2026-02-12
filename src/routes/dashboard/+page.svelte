<script lang="ts">
  import { goto } from '$app/navigation';
  import { logout } from '$lib/stores/auth';
  import { onMount } from 'svelte';
  import { token } from '$lib/stores/auth';
  import { get } from 'svelte/store';

  onMount(() => {
    if (!get(token)) {
      goto('/login');
    }
  });

  function handleLogout() {
    // clears token from store and localStorage, for testing
    logout();
    goto('/login');
  }
</script>

<div class="dashboard">
  <header class="header">
    <h1>Dashboard</h1>
    <button on:click={handleLogout} class="btn-logout">Logout</button>
  </header>

  <main class="content">
    <div class="welcome-card">
      <h2>Welcome!</h2>
      <p>You are a token‑authenticated and certified password‑encrypted user.</p>
    </div>
  </main>
</div>

<style>
  .dashboard {
    min-height: 100vh;
    background: #f7fafc;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  }

  .header {
    background: white;
    padding: 1rem 2rem;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .header h1 {
    margin: 0;
    font-size: 1.5rem;
    color: #333;
    font-weight: 600;
  }

  .btn-logout {
    background: transparent;
    border: 1px solid #e2e8f0;
    padding: 0.5rem 1.25rem;
    border-radius: 6px;
    color: #4a5568;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
  }

  .btn-logout:hover {
    background: #f56565;
    border-color: #f56565;
    color: white;
  }

  .content {
    max-width: 800px;
    margin: 2rem auto;
    padding: 0 1rem;
  }

  .welcome-card {
    background: white;
    border-radius: 16px;
    padding: 2rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    text-align: center;
  }

  .welcome-card h2 {
    margin-top: 0;
    margin-bottom: 1rem;
    color: #2d3748;
    font-size: 1.8rem;
  }

  .welcome-card p {
    color: #4a5568;
    line-height: 1.6;
    margin: 0.5rem 0;
  }
</style>