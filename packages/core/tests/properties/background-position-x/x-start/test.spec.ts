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
        features: ['properties.background-position-x'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background-position-x: x-start;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.background-position-x.x-start',
        '"x-start" value specified as background-position-x',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-position-x',
      ),
    },
  ],
});
