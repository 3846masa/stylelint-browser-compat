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
        #id { padding-top: env(viewport-segment-height); }
      `,
      line: 1,
      column: 24,
      endLine: 1,
      endColumn: 47,
      message: messages.rejected(
        'types.env.viewport-segment-height',
        '"viewport-segment-height" environment variable',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/env',
      ),
    },
  ],
});
