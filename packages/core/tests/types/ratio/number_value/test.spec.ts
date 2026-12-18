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
        features: ['types', 'types.ratio'],
      },
      browserslist: 'safari 15.1',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { aspect-ratio: 1.5; }
      `,
      line: 1,
      column: 21,
      endLine: 1,
      endColumn: 24,
      message: messages.rejected(
        'types.ratio.number_value',
        'single number as ratio',
        'Safari 15.1. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/ratio',
        '',
      ),
    },
  ],
});
