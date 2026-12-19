import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 113' }],
  reject: [
    {
      code: stripIndent`
        :lang(en-*) {
        }
      `,
      column: 1,
      endColumn: 12,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'selectors.lang.wildcards',
        'Wildcard matching for :lang()',
        'Firefox 113',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:lang',
      ),
    },
    {
      // The position must not depend on a regenerated selector string.
      code: stripIndent`
        a  >  b:lang(en-*) {
        }
      `,
      column: 8,
      endColumn: 19,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'selectors.lang.wildcards',
        'Wildcard matching for :lang()',
        'Firefox 113',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:lang',
      ),
    },
  ],
});
