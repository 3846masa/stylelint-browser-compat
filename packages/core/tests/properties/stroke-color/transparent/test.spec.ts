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
        features: ['properties.stroke-color'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          stroke-color: transparent;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 28,
      message: messages.rejected(
        'properties.stroke-color.transparent',
        '"transparent" value specified as stroke-color',
        'IE 8',
        '',
      ),
    },
  ],
});
