import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.user-modify'] }, browserslist: 'firefox 162' }],
  reject: [
    {
      code: stripIndent`
        #id {
          user-modify: read-write-plaintext-only(1px);
        }
      `,
      column: 16,
      endColumn: 46,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.user-modify.read-write-plaintext-only',
        '"read-write-plaintext-only()" function specified as user-modify',
        'Firefox 162',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/user-modify',
      ),
    },
  ],
});
