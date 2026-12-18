/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { padding-top: env(safe-area-inset-top); }
      `,
      line: 1,
      column: 20,
      endLine: 1,
      endColumn: 44,
      message: messages.rejected(
        'types.env',
        '"env()" function',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/env',
      ),
    },
    {
      code: stripIndent`
        #id { padding-top: env(safe-area-inset-top); }
      `,
      line: 1,
      column: 24,
      endLine: 1,
      endColumn: 43,
      message: messages.rejected(
        'types.env.safe-area-inset-top',
        '"safe-area-inset-top" environment variable',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/env',
      ),
    },
  ],
});
