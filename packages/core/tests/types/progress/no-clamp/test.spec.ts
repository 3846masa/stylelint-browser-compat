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
        features: ['types.progress'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { width: progress(10px, 0px, 100px no-clamp); }
      `,
      line: 1,
      column: 40,
      endLine: 1,
      endColumn: 48,
      message: messages.rejected(
        'types.progress.no-clamp',
        '"no-clamp" keyword for progress()',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/progress',
      ),
    },
  ],
});
