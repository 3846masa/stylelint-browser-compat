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
        features: ['types.overflow'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { overflow: clip; }
      `,
      line: 1,
      column: 17,
      endLine: 1,
      endColumn: 21,
      message: messages.rejected(
        'types.overflow.clip',
        '"clip" value for overflow',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/overflow_value',
      ),
    },
    {
      code: stripIndent`
        #id { overflow: clip; }
      `,
      line: 1,
      column: 17,
      endLine: 1,
      endColumn: 21,
      message: messages.rejected(
        'properties.overflow.clip',
        '"clip" value specified as overflow',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/overflow',
      ),
    },
  ],
});
