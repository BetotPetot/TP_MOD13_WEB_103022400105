
const API_URL = 'http://localhost:3000';

export async function loginUser(email, password) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Login gagal');
  }

  return data;
}

export async function suggestPriority(token, task) {
  const response = await fetch(`${API_URL}/ai/suggest-priority`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(task),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Gagal meminta rekomendasi AI');
  }

  return data;
}


// GET: Mengambil semua task
export async function getTasks(token) {
  const response = await fetch(`${API_URL}/tasks`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Gagal mengambil daftar tugas');
  }

  return data;
}

// GET: Mengambil task berdasarkan ID
export async function getTask(token, id) {
  const response = await fetch(`${API_URL}/tasks/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Gagal mengambil detail tugas');
  }

  return data;
}

// POST: Membuat task baru
export async function createTask(token, task) {
  const response = await fetch(`${API_URL}/tasks`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(task),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Gagal membuat tugas');
  }

  return data;
}

// PATCH: Memperbarui task
export async function updateTask(token, id, task) {
  const response = await fetch(`${API_URL}/tasks/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(task),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Gagal memperbarui tugas');
  }

  return data;
}

// DELETE: Menghapus task
export async function deleteTask(token, id) {
  const response = await fetch(`${API_URL}/tasks/${id}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Gagal menghapus tugas');
  }

  return data;
}
