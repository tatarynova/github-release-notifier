describe('Subscriptions validation', () => {

  describe('email validation', () => {
    
    function isValidEmail(email) {
      if (!email) return false;
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    test('валідний email повертає true', () => {
      expect(isValidEmail('test@gmail.com')).toBe(true);
    });

    test('email без @ повертає false', () => {
      expect(isValidEmail('testgmail.com')).toBe(false);
    });

    test('порожній email повертає false', () => {
      expect(isValidEmail('')).toBe(false);
    });

    test('email без домену повертає false', () => {
      expect(isValidEmail('test@')).toBe(false);
    });

    test('null повертає false', () => {
      expect(isValidEmail(null)).toBe(false);
    });

  });

  describe('repo format validation', () => {

    function isValidRepo(repo) {
      if (!repo) return false;
      const parts = repo.split('/');
      return parts.length === 2 && !!parts[0] && !!parts[1];
    }

    test('правильний формат owner/repo повертає true', () => {
      expect(isValidRepo('golang/go')).toBe(true);
    });

    test('формат без slash повертає false', () => {
      expect(isValidRepo('invalidformat')).toBe(false);
    });

    test('порожній рядок повертає false', () => {
      expect(isValidRepo('')).toBe(false);
    });

    test('тільки slash повертає false', () => {
      expect(isValidRepo('/')).toBe(false);
    });

    test('без owner повертає false', () => {
      expect(isValidRepo('/repo')).toBe(false);
    });

    test('без repo повертає false', () => {
      expect(isValidRepo('owner/')).toBe(false);
    });

    test('два slash повертає false', () => {
      expect(isValidRepo('owner/repo/extra')).toBe(false);
    });

  });

});