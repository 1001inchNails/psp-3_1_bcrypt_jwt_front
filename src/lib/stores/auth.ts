import { writable } from 'svelte/store';
import { browser } from '$app/environment';

// init from localStorage if available
const storedToken = browser ? localStorage.getItem('token') : null;
export const token = writable<string | null>(storedToken);

// keep localStorage in sync
token.subscribe((value) => {
  if (browser) {
    if (value) localStorage.setItem('token', value);
    else localStorage.removeItem('token');
  }
});

// clear token logout, if needed
export const logout = () => token.set(null);