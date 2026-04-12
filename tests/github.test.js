import { checkRepoExists, getLatestRelease } from '../src/services/github.js';

describe('GitHub Service', () => {
  
  describe('checkRepoExists', () => {
    
    test('повертає valid:false для неправильного формату', async () => {
      const result = await checkRepoExists('invalidformat');
      expect(result.valid).toBe(false);
      expect(result.exists).toBe(false);
    });

    test('повертає valid:false для порожнього рядка', async () => {
      const result = await checkRepoExists('');
      expect(result.valid).toBe(false);
    });

    test('повертає valid:false якщо немає repo частини', async () => {
      const result = await checkRepoExists('owner/');
      expect(result.valid).toBe(false);
    });

    test('повертає valid:false якщо немає owner частини', async () => {
      const result = await checkRepoExists('/repo');
      expect(result.valid).toBe(false);
    });

    test('повертає valid:true exists:true для реального репозиторію', async () => {
      const result = await checkRepoExists('golang/go');
      expect(result.valid).toBe(true);
      expect(result.exists).toBe(true);
    });

    test('повертає valid:true exists:false для неіснуючого репозиторію', async () => {
      const result = await checkRepoExists('golang/nonexistentrepo123456');
      expect(result.valid).toBe(true);
      expect(result.exists).toBe(false);
    });

  });

  describe('getLatestRelease', () => {

    test('повертає тег для реального репозиторію з релізами', async () => {
    const tag = await getLatestRelease('facebook/react');
    expect(tag).not.toBeNull();
    expect(typeof tag).toBe('string');
  });

    test('повертає null для репозиторію без релізів', async () => {
      const tag = await getLatestRelease('golang/nonexistentrepo123456');
      expect(tag).toBeNull();
    });

  });

});