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
        features: ['properties.background-color'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          background-color: transparent;
        }
      `,
      line: 2,
      column: 21,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.background-color.transparent',
        '"transparent" value specified as background-color',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/background-color',
      ),
    },
  ],
});
