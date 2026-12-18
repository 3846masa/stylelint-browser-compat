/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['types.env'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { padding-top: env(titlebar-area-y); }
      `,
      line: 1,
      column: 24,
      endLine: 1,
      endColumn: 39,
      message: messages.rejected(
        'types.env.titlebar-area-y',
        '"titlebar-area-y" environment variable',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/env',
      ),
    },
  ],
});
