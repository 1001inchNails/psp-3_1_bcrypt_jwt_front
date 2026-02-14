<script lang="ts">
  import { goto } from '$app/navigation';
  import { apiRequest } from '$lib/api';
  import { token, logout } from '$lib/stores/auth';
  import { signUpSchema } from "$lib/stores/auth";

  let name = '';
  let email = '';
  let password = '';
  let errorMessage = '';
  let isLoading = false;

  async function handleSubmit() {
    errorMessage = '';
    isLoading = true;

    const validation = signUpSchema.safeParse({ name, email, password });
    if (!validation.success) {
      errorMessage = validation.error.issues[0].message;
      isLoading = false;
      return;
    }

    const response = await apiRequest('login/signup', 'POST', { name, email, password });

    // store token in memory and redirect to dash (protected)
    if (response.type === 'success' && response.token) {
      token.set(response.token);
      const verification = await apiRequest("validation/token", "GET");
      console.log("verification:::", verification);

      if (verification.valid) {
        goto("/dashboard");
      } else {
        logout();
        errorMessage = "Received invalid token. Please try again.";
      }
    } else {
      errorMessage = response.message || 'Sign up failed';
    }
    isLoading = false;
  }
</script>

<div class="container">
  <div class="card">
    <h1>Sign Up</h1>

    {#if errorMessage}
      <div class="error-message">{errorMessage}</div>
    {/if}

    <form on:submit|preventDefault={handleSubmit}>
      <div class="form-group">
        <label for="name">Name</label>
        <input 
          type="text" 
          id="name"
          bind:value={name} 
          required 
          placeholder="Perico Palotes"
        />
      </div>

      <div class="form-group">
        <label for="email">Email</label>
        <input 
          type="email" 
          id="email"
          bind:value={email} 
          required 
          placeholder="your@email.com"
        />
      </div>

      <div class="form-group">
        <label for="password">Password</label>
        <input 
          type="password" 
          id="password"
          bind:value={password} 
          required 
          placeholder="••••••••"
        />
      </div>

      <button type="submit" class="btn-primary" disabled={isLoading}>
        {isLoading ? 'Creating account...' : 'Sign Up'}
      </button>
    </form>

    <p class="switch">
    Yes account? <a href="/login">Sign in</a>
    </p>
  </div>
</div>

<style>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  .container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  }

  .card {
    background: white;
    border-radius: 20px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
    padding: 2.5rem;
    width: 100%;
    max-width: 400px;
    margin: 1rem;
  }

  h1 {
    margin-top: 0;
    margin-bottom: 1.5rem;
    font-size: 1.8rem;
    font-weight: 600;
    color: #333;
    text-align: center;
  }

  .form-group {
    margin-bottom: 1.25rem;
  }

  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: #555;
    font-size: 0.9rem;
  }

  input {
    width: 100%;
    padding: 0.75rem 1rem;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 1rem;
    transition: border 0.2s, box-shadow 0.2s;
    box-sizing: border-box;
  }

  input:focus {
    border-color: #667eea;
    outline: none;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }

  .btn-primary {
    width: 100%;
    padding: 0.75rem;
    background: #667eea;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s;
    margin-top: 0.5rem;
  }

  .btn-primary:hover {
    background: #5a67d8;
  }

  .btn-primary:disabled {
    background: #a0aec0;
    cursor: not-allowed;
  }

  .error-message {
    background: #fed7d7;
    color: #c53030;
    padding: 0.75rem;
    border-radius: 8px;
    margin-bottom: 1.5rem;
    font-size: 0.9rem;
    text-align: center;
  }

  .switch {
    text-align: center;
    margin-top: 1.5rem;
    color: #666;
    font-size: 0.9rem;
  }

  .switch a {
    color: #667eea;
    text-decoration: none;
    font-weight: 600;
  }

  .switch a:hover {
    text-decoration: underline;
  }
</style>