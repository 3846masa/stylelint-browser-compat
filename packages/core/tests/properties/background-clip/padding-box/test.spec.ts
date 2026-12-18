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
        features: ['properties', 'properties.background-clip'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background-clip: padding-box;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 31,
      message: messages.rejected(
        'properties.background-clip.padding-box',
        '"padding-box" value specified as background-clip',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-clip',
        '',
      ),
    },
  ],
});
