<script lang="ts">
  import { goto } from "$app/navigation";
  import { logout } from "$lib/stores/auth";
  import { onMount } from "svelte";
  import { token } from "$lib/stores/auth";
  import { get } from "svelte/store";
  import { apiRequest } from "$lib/api";

  onMount(() => {
    if (!get(token)) {
      goto("/login");
    }
  });

  let mainMessage: string =
    "This is a test for a protected endpoint, its internally protected with a verification middleware in the backend";
  let tokenCleared = false;

  function handleLogout() {
    // clears token from memory and redirects to login, for testing
    logout();
    goto("/login");
  }

  function handleJustClearToken() {
    // just clears token
    logout();
    tokenCleared = true;
    mainMessage = "Token cleared from memory";
  }

  function reloadPage() {
    window.location.reload();
  }

  // modal

  let isOpen = false;

  let modalData: { title: string; message: string } | null = null;

  async function handleTest() {
    const response = await apiRequest("test/userlist", "GET");
    console.log(response);

    let userlist: string = "";
    if (response.data) {
      response.data.forEach((element: any) => {
        userlist += `id: ${element.id} - name: ${element.name} - email: ${element.email} \n\n`;
      });

      modalData = {
        title: "User List",
        message: userlist,
      };

      isOpen = true;
    }
  }

  function closeModal() {
    isOpen = false;
    modalData = null;
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === "Escape" && isOpen) {
      closeModal();
    }
  }

  function onBackdropClick(event: MouseEvent) {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  }
</script>

<div class="dashboard">
  <header class="header">
    <h1>Dashboard</h1>
    <button on:click={handleLogout} class="btn-primary">Logout</button>
  </header>

  <main class="content">
    <div class="welcome-card">
      <h2>Welcome!</h2>
      <p class:cleared={tokenCleared}>{mainMessage}</p>
    </div>

    <div class="tests">
      <div class="testCont">
        <h1>Test button 1</h1>
        <p>
          This is a test for a protected endpoint, its internally protected with a
          verification middleware in the backend
        </p>
        <button on:click={handleTest} class="btn-primary">Get list of users</button>
      </div>

      <div class="testCont">
        <h1>Test button 2</h1>
        <p>This is a test for clearing the token from memory</p>
        <button on:click={handleJustClearToken} class="btn-primary">Clear token</button>
      </div>

      <div class="testCont">
        <h1>Test button 3</h1>
        <p>
          This is for reloading the page, which clears the token from memory. Its a feature, not a bug...
        </p>
        <button on:click={reloadPage} class="btn-primary">Refresh page</button>
      </div>
    </div>
  </main>
</div>

<svelte:window on:keydown={handleKeydown} />

{#if isOpen && modalData}
  <div class="backdrop" on:click={onBackdropClick} role="presentation">
    <div
      class="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <header class="modal-header">
        <h2 id="modal-title">{modalData.title}</h2>
        <button class="close-btn" on:click={closeModal} aria-label="Close">
          &times;
        </button>
      </header>
      <div class="modal-body">
        <p class="userlist">{modalData.message}</p>
      </div>
    </div>
  </div>
{/if}

<style>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  .dashboard {
    min-height: 100vh;
    background: #f9fafb;
    font-family:
      system-ui,
      -apple-system,
      'Segoe UI',
      Roboto,
      'Helvetica Neue',
      sans-serif;
    color: #1e293b;
    line-height: 1.5;
  }

  .header {
    background: white;
    padding: 1rem 2rem;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #e9eef2;
  }

  .header h1 {
    font-size: 1.5rem;
    font-weight: 600;
    color: #0f172a;
    letter-spacing: -0.01em;
  }

  .content {
    max-width: 1000px;
    margin: 2.5rem auto;
    padding: 0 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .testCont{
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 300px;
  }

  .welcome-card {
    background: white;
    border-radius: 20px;
    padding: 2.5rem 2rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
    text-align: center;
    border: 1px solid #edf2f7;
  }

  .welcome-card h2 {
    font-size: 2rem;
    font-weight: 600;
    color: #0f172a;
    margin-bottom: 1rem;
    letter-spacing: -0.02em;
  }

  .welcome-card p {
    color: #475569;
    max-width: 500px;
    margin: 0 auto;
  }

  .welcome-card p.cleared {
    color: #b91c1c;
    font-weight: 500;
  }

  .tests {
    display: flex;
    flex-wrap: wrap;
    gap: 1.5rem;
    background: transparent;
    padding: 0;
    border: none;
    box-shadow: none;
  }

  .tests > div {
    flex: 1 1 250px;
    background: white;
    border-radius: 16px;
    padding: 1.75rem;
    border: 1px solid #edf2f7;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
    transition: transform 0.1s ease, box-shadow 0.1s ease;
  }

  .tests > div:hover {
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.05);
  }

  .tests h1 {
    font-size: 1.35rem;
    margin-bottom: 0.75rem;
    color: #0f172a;
  }

  .tests p {
    color: #475569;
    margin-bottom: 1.5rem;
    line-height: 1.6;
  }

  .tests button {
    width: 100%;
    margin-top: 0;
  }

  .btn-primary {
    padding: 0.75rem;
    background: #667eea;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s;
    display: inline-block;
    text-align: center;
  }

  .btn-primary:hover {
    background: #5a67d8;
  }

  .btn-primary:disabled {
    background: #a0aec0;
    cursor: not-allowed;
  }

  .backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(15, 23, 42, 0.5);
    backdrop-filter: blur(2px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  }

  .modal {
    background: white;
    border-radius: 20px;
    width: 90%;
    max-width: 500px;
    box-shadow: 0 20px 30px -10px rgba(0, 0, 0, 0.2);
    animation: fadeIn 0.2s ease-out;
    border: 1px solid #e2e8f0;
  }

  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid #e9eef2;
  }

  .modal-header h2 {
    font-size: 1.2rem;
    font-weight: 600;
    color: #0f172a;
  }

  .close-btn {
    background: none;
    border: none;
    font-size: 1.75rem;
    line-height: 1;
    color: #94a3b8;
    cursor: pointer;
    padding: 0 0.25rem;
    transition: color 0.2s;
  }

  .close-btn:hover {
    color: #1e293b;
  }

  .close-btn:focus-visible {
    outline: 2px solid #3b82f6;
    outline-offset: 2px;
    border-radius: 4px;
  }

  .modal-body {
    padding: 1.5rem;
    color: #334155;
  }

  .userlist {
    white-space: pre-line;
    font-family: 'SF Mono', 'Fira Code', monospace;
    font-size: 0.9rem;
    background: #f8fafc;
    padding: 1rem;
    border-radius: 8px;
    border: 1px solid #e2e8f0;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: scale(0.96);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  @media (max-width: 600px) {
    .header {
      padding: 1rem;
    }
    .content {
      padding: 0 1rem;
      margin: 1.5rem auto;
    }
    .welcome-card {
      padding: 2rem 1rem;
    }
    .welcome-card h2 {
      font-size: 1.75rem;
    }
    .tests {
      gap: 1rem;
    }
    .tests > div {
      flex: 1 1 100%;
    }
  }
</style>