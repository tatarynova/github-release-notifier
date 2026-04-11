export async function checkRepoExists(repo) {
  // checking owner/repo
  const parts = repo.split('/');
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    return { valid: false, exists: false };
  }

  const [owner, repoName] = parts;

  const headers = {
    'Accept': 'application/vnd.github.v3+json',
  };

  if (process.env.GITHUB_TOKEN) {
    headers['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const response = await fetch(
    `https://api.github.com/repos/${owner}/${repoName}`,
    { headers }
  );

  if (response.status === 404) {
    return { valid: true, exists: false };
  }

  if (response.status === 429) {
    throw new Error('GitHub API rate limit exceeded');
  }

  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.status}`);
  }

  return { valid: true, exists: true };
}

export async function getLatestRelease(repo) {
  const [owner, repoName] = repo.split('/');

  const headers = {
    'Accept': 'application/vnd.github.v3+json',
  };

  if (process.env.GITHUB_TOKEN) {
    headers['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const response = await fetch(
    `https://api.github.com/repos/${owner}/${repoName}/releases/latest`,
    { headers }
  );

  if (response.status === 404) return null;
  if (response.status === 429) throw new Error('GitHub API rate limit exceeded');
  if (!response.ok) throw new Error(`GitHub API error: ${response.status}`);

  const data = await response.json();
  return data.tag_name;
}