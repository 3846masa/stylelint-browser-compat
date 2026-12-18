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
        features: ['properties.fit-tolerance'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          fit-tolerance: infinite;
        }
      `,
      line: 2,
      column: 18,
      endLine: 2,
      endColumn: 26,
      message: messages.rejected(
        'properties.fit-tolerance.infinite',
        '"infinite" value specified as fit-tolerance',
        'IE 8',
        '',
      ),
    },
  ],
});
