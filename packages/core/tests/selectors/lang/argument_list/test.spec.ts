import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 113' }],
  reject: [
    {
      code: stripIndent`
        :lang(en, fr) {
        }
      `,
      column: 1,
      endColumn: 14,
      endLine: 1,
      line: 1,
      message: messages.rejected(
        'selectors.lang.argument_list',
        'Comma-separated list of language codes for :lang()',
        'Firefox 113',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Selectors/:lang',
      ),
    },
  ],
});
