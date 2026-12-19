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
        features: ['properties.clear'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          clear: none;
        }
      `,
      line: 2,
      column: 10,
      endLine: 2,
      endColumn: 14,
      message: messages.rejected(
        'properties.clear.none',
        '"none" value specified as clear',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clear',
      ),
    },
  ],
});
