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
        features: ['properties', 'properties.background-origin'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background-origin: padding-box;
        }
      `,
      line: 2,
      column: 22,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.background-origin.padding-box',
        '"padding-box" value specified as background-origin',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-origin',
        '',
      ),
    },
  ],
});
